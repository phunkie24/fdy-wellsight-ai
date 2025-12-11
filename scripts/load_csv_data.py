#!/usr/bin/env python3
"""
Load Oklahoma Well Data from rdbms-wells.csv into PostgreSQL
"""
import csv
import asyncio
import asyncpg
from pathlib import Path
import os
from datetime import datetime


async def load_well_data():
    """Load well data from CSV into PostgreSQL"""
    
    # Database connection
    conn = await asyncpg.connect(
        host=os.getenv("DB_HOST", "postgres"),
        port=int(os.getenv("DB_PORT", "5432")),
        database=os.getenv("DB_NAME", "wellsight"),
        user=os.getenv("DB_USER", "wellsight_user"),
        password=os.getenv("DB_PASSWORD", "Yfunky24")
    )
    
    print("🌱 Loading Oklahoma well data from CSV...")
    
    csv_file = Path("/app/data/rdbms-wells.csv")
    
    if not csv_file.exists():
        print(f"⚠️  CSV file not found at {csv_file}")
        print("   Please place rdbms-wells.csv in the data/ directory")
        await conn.close()
        return
    
    # Read CSV and insert data
    inserted_count = 0
    with open(csv_file, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        
        for row in reader:
            try:
                # Extract well data
                api = row.get('API', '')
                well_name = row.get('WELL_NAME', '')
                well_num = row.get('WELL_NUM', '')
                operator = row.get('OPERATOR', '')
                well_status = row.get('WELLSTATUS', 'UNKNOWN')
                well_type = row.get('WELLTYPE', 'OIL')
                county = row.get('COUNTY', '')
                latitude = float(row.get('SH_LAT', 0)) if row.get('SH_LAT') else None
                longitude = float(row.get('SH_LON', 0)) if row.get('SH_LON') else None
                
                # Map status to our enum
                status_map = {
                    'ACTIVE': 'NORMAL',
                    'PRODUCING': 'NORMAL',
                    'INACTIVE': 'OFFLINE',
                    'PLUGGED': 'OFFLINE',
                    'ABANDONED': 'OFFLINE'
                }
                mapped_status = status_map.get(well_status.upper(), 'NORMAL')
                
                # Insert into database
                await conn.execute(
                    """
                    INSERT INTO wells (well_id, name, operator, status, well_type, 
                                     county, latitude, longitude, created_at, updated_at)
                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
                    ON CONFLICT (well_id) DO UPDATE SET
                        name = EXCLUDED.name,
                        operator = EXCLUDED.operator,
                        status = EXCLUDED.status,
                        updated_at = EXCLUDED.updated_at
                    """,
                    api, f"{well_name} #{well_num}", operator, mapped_status, well_type,
                    county, latitude, longitude, datetime.utcnow(), datetime.utcnow()
                )
                
                inserted_count += 1
                
                if inserted_count % 100 == 0:
                    print(f"   Loaded {inserted_count} wells...")
                    
            except Exception as e:
                print(f"   Error loading well {api}: {e}")
                continue
    
    await conn.close()
    print(f"✅ Loaded {inserted_count} wells from CSV")


if __name__ == "__main__":
    asyncio.run(load_well_data())
