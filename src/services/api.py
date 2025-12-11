"""
API Service - REST endpoints for WellSight AI
Fetches real data from PostgreSQL (no dummy data)
"""
from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from datetime import datetime, timedelta
import asyncpg
import os

router = APIRouter()

# Database connection pool
db_pool = None

async def get_db_pool():
    """Get database connection pool"""
    global db_pool
    if db_pool is None:
        db_pool = await asyncpg.create_pool(
            host=os.getenv("DB_HOST", "postgres"),
            port=int(os.getenv("DB_PORT", "5432")),
            database=os.getenv("DB_NAME", "wellsight"),
            user=os.getenv("DB_USER", "wellsight_user"),
            password=os.getenv("DB_PASSWORD", "Yfunky24"),
            min_size=5,
            max_size=20
        )
    return db_pool


@router.get("/wells")
async def list_wells(
    limit: int = Query(50, le=500),
    offset: int = Query(0, ge=0),
    status: Optional[str] = None,
    operator: Optional[str] = None
):
    """List all wells with pagination and filters"""
    pool = await get_db_pool()
    
    # Build query
    where_clauses = []
    params = []
    param_count = 1
    
    if status:
        where_clauses.append(f"status = ${param_count}")
        params.append(status)
        param_count += 1
    
    if operator:
        where_clauses.append(f"operator ILIKE ${param_count}")
        params.append(f"%{operator}%")
        param_count += 1
    
    where_sql = f"WHERE {' AND '.join(where_clauses)}" if where_clauses else ""
    
    # Get wells
    async with pool.acquire() as conn:
        wells = await conn.fetch(
            f"""
            SELECT well_id, name, operator, status, well_type, county, 
                   latitude, longitude, created_at, updated_at
            FROM wells
            {where_sql}
            ORDER BY updated_at DESC
            LIMIT ${param_count} OFFSET ${param_count + 1}
            """,
            *params, limit, offset
        )
        
        total = await conn.fetchval(
            f"SELECT COUNT(*) FROM wells {where_sql}",
            *params
        )
    
    return {
        "wells": [dict(w) for w in wells],
        "total": total,
        "limit": limit,
        "offset": offset
    }


@router.get("/wells/{well_id}")
async def get_well(well_id: str):
    """Get well details with latest sensor reading"""
    pool = await get_db_pool()
    
    async with pool.acquire() as conn:
        well = await conn.fetchrow(
            """
            SELECT well_id, name, operator, status, well_type, county,
                   latitude, longitude, created_at, updated_at
            FROM wells
            WHERE well_id = $1
            """,
            well_id
        )
        
        if not well:
            raise HTTPException(status_code=404, detail="Well not found")
        
        # Get latest sensor reading
        latest_reading = await conn.fetchrow(
            """
            SELECT timestamp, pressure_psi, temp_f, vibration_mms,
                   flow_bbl_day, pump_rpm, motor_current_amps
            FROM sensor_readings
            WHERE well_id = $1
            ORDER BY timestamp DESC
            LIMIT 1
            """,
            well_id
        )
        
        # Get active prediction
        prediction = await conn.fetchrow(
            """
            SELECT prediction_id, predicted_at, failure_time, 
                   failure_probability, component, root_cause, confidence
            FROM predictions
            WHERE well_id = $1 AND failure_time > NOW()
            ORDER BY failure_probability DESC
            LIMIT 1
            """,
            well_id
        )
        
        well_data = dict(well)
        well_data['latest_reading'] = dict(latest_reading) if latest_reading else None
        well_data['active_prediction'] = dict(prediction) if prediction else None
        
        return well_data


@router.get("/predictions/recent")
async def get_recent_predictions(limit: int = Query(20, le=100)):
    """Get recent failure predictions"""
    pool = await get_db_pool()
    
    async with pool.acquire() as conn:
        predictions = await conn.fetch(
            """
            SELECT p.prediction_id, p.well_id, w.name as well_name,
                   p.predicted_at, p.failure_time, p.failure_probability,
                   p.component, p.root_cause, p.confidence
            FROM predictions p
            JOIN wells w ON p.well_id = w.well_id
            WHERE p.failure_time > NOW()
            ORDER BY p.failure_probability DESC, p.predicted_at DESC
            LIMIT $1
            """,
            limit
        )
    
    return {
        "predictions": [dict(p) for p in predictions],
        "total": len(predictions)
    }


@router.get("/alerts")
async def list_alerts(
    well_id: Optional[str] = None,
    severity: Optional[str] = None,
    acknowledged: Optional[bool] = None,
    limit: int = Query(50, le=200)
):
    """List alerts with filters"""
    pool = await get_db_pool()
    
    where_clauses = []
    params = []
    param_count = 1
    
    if well_id:
        where_clauses.append(f"a.well_id = ${param_count}")
        params.append(well_id)
        param_count += 1
    
    if severity:
        where_clauses.append(f"a.severity = ${param_count}")
        params.append(severity)
        param_count += 1
    
    if acknowledged is not None:
        where_clauses.append(f"a.acknowledged = ${param_count}")
        params.append(acknowledged)
        param_count += 1
    
    where_sql = f"WHERE {' AND '.join(where_clauses)}" if where_clauses else ""
    
    async with pool.acquire() as conn:
        alerts = await conn.fetch(
            f"""
            SELECT a.alert_id, a.well_id, w.name as well_name,
                   a.severity, a.message, a.created_at, 
                   a.acknowledged, a.acknowledged_at
            FROM alerts a
            JOIN wells w ON a.well_id = w.well_id
            {where_sql}
            ORDER BY a.created_at DESC
            LIMIT ${param_count}
            """,
            *params, limit
        )
    
    return {
        "alerts": [dict(a) for a in alerts],
        "total": len(alerts)
    }


@router.get("/analytics/summary")
async def get_analytics_summary():
    """Get dashboard analytics summary"""
    pool = await get_db_pool()
    
    async with pool.acquire() as conn:
        # Total wells
        total_wells = await conn.fetchval("SELECT COUNT(*) FROM wells")
        
        # Active wells
        active_wells = await conn.fetchval(
            "SELECT COUNT(*) FROM wells WHERE status = 'NORMAL'"
        )
        
        # Wells at risk (with high probability predictions)
        wells_at_risk = await conn.fetchval(
            """
            SELECT COUNT(DISTINCT well_id) FROM predictions
            WHERE failure_probability > 0.5 AND failure_time > NOW()
            """
        )
        
        # Recent predictions (last 24h)
        recent_predictions = await conn.fetchval(
            """
            SELECT COUNT(*) FROM predictions
            WHERE predicted_at > NOW() - INTERVAL '24 hours'
            """
        )
        
        # Unacknowledged alerts
        unack_alerts = await conn.fetchval(
            "SELECT COUNT(*) FROM alerts WHERE acknowledged = FALSE"
        )
        
        # Operators
        operators = await conn.fetch(
            """
            SELECT operator, COUNT(*) as well_count
            FROM wells
            WHERE operator IS NOT NULL AND operator != ''
            GROUP BY operator
            ORDER BY well_count DESC
            LIMIT 10
            """
        )
        
        # Counties
        counties = await conn.fetch(
            """
            SELECT county, COUNT(*) as well_count
            FROM wells
            WHERE county IS NOT NULL AND county != ''
            GROUP BY county
            ORDER BY well_count DESC
            LIMIT 10
            """
        )
    
    return {
        "total_wells": total_wells,
        "active_wells": active_wells,
        "wells_at_risk": wells_at_risk,
        "recent_predictions": recent_predictions,
        "unacknowledged_alerts": unack_alerts,
        "top_operators": [dict(o) for o in operators],
        "top_counties": [dict(c) for c in counties]
    }


@router.get("/wells/map")
async def get_wells_map():
    """Get well locations for map visualization"""
    pool = await get_db_pool()
    
    async with pool.acquire() as conn:
        wells = await conn.fetch(
            """
            SELECT well_id, name, status, latitude, longitude
            FROM wells
            WHERE latitude IS NOT NULL AND longitude IS NOT NULL
            LIMIT 1000
            """
        )
    
    return {
        "wells": [dict(w) for w in wells]
    }
