-- WellSight AI Database Schema
-- PostgreSQL 15+

-- Wells table (from Oklahoma CSV data)
CREATE TABLE IF NOT EXISTS wells (
    well_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    operator VARCHAR(200),
    status VARCHAR(20) DEFAULT 'NORMAL',
    well_type VARCHAR(50),
    county VARCHAR(100),
    latitude FLOAT,
    longitude FLOAT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_wells_status ON wells(status);
CREATE INDEX idx_wells_operator ON wells(operator);
CREATE INDEX idx_wells_county ON wells(county);
CREATE INDEX idx_wells_location ON wells(latitude, longitude);

-- Sensor readings (time-series data)
CREATE TABLE IF NOT EXISTS sensor_readings (
    reading_id SERIAL PRIMARY KEY,
    well_id VARCHAR(50) REFERENCES wells(well_id),
    timestamp TIMESTAMP NOT NULL,
    pressure_psi FLOAT,
    temp_f FLOAT,
    vibration_mms FLOAT,
    flow_bbl_day FLOAT,
    pump_rpm INTEGER,
    motor_current_amps FLOAT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_sensor_readings_well ON sensor_readings(well_id, timestamp DESC);

-- Predictions
CREATE TABLE IF NOT EXISTS predictions (
    prediction_id VARCHAR(100) PRIMARY KEY,
    well_id VARCHAR(50) REFERENCES wells(well_id),
    predicted_at TIMESTAMP NOT NULL,
    failure_time TIMESTAMP NOT NULL,
    failure_probability FLOAT CHECK (failure_probability BETWEEN 0 AND 1),
    component VARCHAR(100),
    root_cause TEXT,
    confidence FLOAT CHECK (confidence BETWEEN 0 AND 1),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_predictions_well ON predictions(well_id);
CREATE INDEX idx_predictions_probability ON predictions(failure_probability DESC);
CREATE INDEX idx_predictions_time ON predictions(failure_time);

-- Alerts
CREATE TABLE IF NOT EXISTS alerts (
    alert_id SERIAL PRIMARY KEY,
    well_id VARCHAR(50) REFERENCES wells(well_id),
    severity VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMP
);

CREATE INDEX idx_alerts_well ON alerts(well_id);
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_alerts_created ON alerts(created_at DESC);

-- Work Orders
CREATE TABLE IF NOT EXISTS work_orders (
    order_id VARCHAR(100) PRIMARY KEY,
    well_id VARCHAR(50) REFERENCES wells(well_id),
    prediction_id VARCHAR(100) REFERENCES predictions(prediction_id),
    status VARCHAR(20) NOT NULL,
    priority VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL,
    scheduled_for TIMESTAMP,
    completed_at TIMESTAMP,
    assigned_to VARCHAR(100),
    estimated_duration_hours FLOAT,
    actual_duration_hours FLOAT,
    cost DECIMAL(12,2)
);

CREATE INDEX idx_work_orders_well ON work_orders(well_id);
CREATE INDEX idx_work_orders_status ON work_orders(status);
