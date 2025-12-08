"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingServices = void 0;
const db_1 = require("../../config/db");
// status?: 'active' | 'cancelled' | 'returned'; 
const createBooking = async (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price) => {
    // const bookingStatus = status || 'active';
    const result = await db_1.pool.query(`INSERT INTO bookings(customer_id,vehicle_id,rent_start_date,rent_end_date,total_price) VALUES($1,$2,$3,$4,$5) RETURNING *`, [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price,]);
    await db_1.pool.query(`UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`, [vehicle_id]);
    return result;
};
const getAllBookings = async () => {
    const result = await db_1.pool.query(`SELECT * FROM  bookings `);
    return result;
};
const updateBooking = async (status, id) => {
    const result = await db_1.pool.query(`UPDATE bookings  SET status=$1 WHERE id=$2`, [status, id]);
    return result;
};
const getsingelboking = async (id) => {
    const result = db_1.pool.query(`SELECT * FROM bookings WHERE id=$1`, [id]);
    return result;
};
const getBookingsByCustomerId = async (customerId) => {
    return db_1.pool.query("SELECT * FROM bookings WHERE customer_id = $1 ", [customerId]);
};
const getVehicleBookings = async (vehicle_id) => {
    return db_1.pool.query(`
    SELECT * FROM bookings
    WHERE vehicle_id = $1 AND status = 'active'
  `, [vehicle_id]);
};
exports.bookingServices = {
    createBooking,
    getAllBookings,
    updateBooking,
    getsingelboking,
    getBookingsByCustomerId,
    getVehicleBookings
};
