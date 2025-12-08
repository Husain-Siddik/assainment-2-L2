
import { pool } from "../../config/db";

// status?: 'active' | 'cancelled' | 'returned'; 

const createBooking = async (customer_id: number,
  vehicle_id: number, rent_start_date: string,
  rent_end_date: string, total_price: number) => {

  // const bookingStatus = status || 'active';

  const result = await pool.query(`INSERT INTO bookings(customer_id,vehicle_id,rent_start_date,rent_end_date,total_price) VALUES($1,$2,$3,$4,$5) RETURNING *`, [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price,])

  await pool.query(
    `UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`,
    [vehicle_id]
  );

  return result
}


const getAllBookings = async () => {

  const result = await pool.query(`SELECT * FROM  bookings `)
  return result
}

const updateBooking = async (status:string ,id:string) =>{

  const result = await pool.query(`UPDATE bookings  SET status=$1 WHERE id=$2`,[status,id])
 
  return result
}

const getsingelboking =async (id:string |number) =>{

  const result = pool.query(`SELECT * FROM bookings WHERE id=$1`,[id])
  
  return result
}

const getBookingsByCustomerId = async (customerId: number) => {
  return pool.query(
    "SELECT * FROM bookings WHERE customer_id = $1 ",
    [customerId]
  );
};


const getVehicleBookings = async (vehicle_id: number) => {
  return pool.query(`
    SELECT * FROM bookings
    WHERE vehicle_id = $1 AND status = 'active'
  `, [vehicle_id]);
};


export const bookingServices = {

  createBooking,
  getAllBookings,
  updateBooking,
  getsingelboking,
  getBookingsByCustomerId,
  getVehicleBookings

}