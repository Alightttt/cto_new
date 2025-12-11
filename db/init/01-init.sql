-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types if needed
CREATE TYPE user_status AS ENUM ('active', 'inactive', 'pending');

-- Initialize the database with any custom settings
SET timezone = 'UTC';