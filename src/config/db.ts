import config from ".";
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: `${config.connection_str}`

})

const initDb = async () => {

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(250) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `);

  await pool.query(`
     CREATE TABLE  IF NOT EXISTS vehicles(
     id SERIAL PRIMARY KEY,
     vehicle_name VARCHAR(50) NOT NULL,
     type VARCHAR(50),
     registration_number VARCHAR(100) UNIQUE NOT NULL,
     daily_rent_price INT NOT NULL CHECK (daily_rent_price > 0),
     availability_status VARCHAR(100) NOT NULL CHECK(availability_status IN ('available', 'booked')),
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()

     )
    `)

  await pool.query(`
       CREATE TABLE  IF NOT EXISTS bookings(
       id SERIAL PRIMARY KEY,
       customer_id INT REFERENCES users(id) ON DELETE RESTRICT,
       vehicle_id INT REFERENCES vehicles(id) ON DELETE RESTRICT,
       rent_start_date DATE NOT NULL,
       rent_end_date DATE NOT NULL CHECK(rent_end_date > rent_start_date ),
       total_price INT  NOT NULL CHECK(total_price > 0),
       status VARCHAR(50) NOT NULL DEFAULT 'active' 
       CHECK (status IN ('active', 'cancelled', 'returned'))
       ) 
    `)


}

export default initDb;