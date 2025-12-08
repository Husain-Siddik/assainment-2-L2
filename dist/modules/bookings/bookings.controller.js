"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingController = void 0;
const vehicles_services_1 = require("./../vehicles/vehicles.services");
const user_services_1 = require("./../user/user.services");
const bookings_services_1 = require("./bookings.services");
const createBooking = async (req, res) => {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date } = req.body;
    const diffMs = new Date(rent_end_date).getTime() - new Date(rent_start_date).getTime();
    const totalDays = diffMs / (1000 * 60 * 60 * 24);
    try {
        //  Check 
        const vehicleBookings = await bookings_services_1.bookingServices.getVehicleBookings(vehicle_id);
        const isBooked = vehicleBookings.rows.some(b => {
            return !(new Date(b.rent_end_date) < new Date(rent_start_date) ||
                new Date(b.rent_start_date) > new Date(rent_end_date));
        });
        if (isBooked) {
            return res.status(400).json({
                success: false,
                message: "Vehicle already booked for selected dates"
            });
        }
        const vehicaleresult = await vehicles_services_1.vehiclesServices.getSingleVehicle(vehicle_id);
        const { vehicle_name, daily_rent_price } = vehicaleresult.rows[0];
        const total_price = daily_rent_price * totalDays;
        const result = await bookings_services_1.bookingServices.createBooking(customer_id, vehicle_id, rent_start_date, rent_end_date, total_price);
        const data = result.rows[0];
        const responsedata = {
            ...data,
            vehicle: {
                vehicle_name: vehicle_name,
                daily_rent_price: daily_rent_price
            }
        };
        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: responsedata
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
//     try {
//         const bookingResult = await bookingServices.getAllBookings();
//         const bookings = bookingResult.rows;
//         const User = req.user as JwtPayload; 
//         const data = await Promise.all(
//             bookings.map(async (b) => {
//                 const userResult = await userServices.getUserByEmail(User.email);
//                 // Customer 
//                 const customer = await userServices.getSingelUser(b.customer_id.toString());
//                 const customerData = customer.rows[0];
//                 // Vehicle info 
//                 const vehicle = await vehiclesServices.getSingleVehicle(b.vehicle_id.toString());
//                 const vehicleData = vehicle.rows[0];
//                 // Dates fromate 
//                 const formatDate = (date: string | Date) => new Date(date).toISOString().slice(0, 10);
//                 return {
//                     ...b,
//                     rent_start_date: formatDate(b.rent_start_date),
//                     rent_end_date: formatDate(b.rent_end_date),
//                     customer: {
//                         name: customerData.name,
//                         email: customerData.email
//                     },
//                     vehicle: {
//                         vehicle_name: vehicleData.vehicle_name,
//                         registration_number: vehicleData.registration_number
//                     }
//                 };
//             })
//         );
//         res.status(200).json({
//             success: true,
//             message: "Bookings retrieved successfully",
//             data
//         });
//     } catch (error: any) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };
const updateBooking = async (req, res) => {
    try {
        const { status } = req.body;
        const result = await bookings_services_1.bookingServices.updateBooking(status, req.params.bookingId);
        const booking = await bookings_services_1.bookingServices.getsingelboking(req.params.bookingId);
        const bookingdata = booking.rows[0];
        const vehicale = await vehicles_services_1.vehiclesServices.getSingleVehicle(bookingdata.vehicle_id);
        const updateVehicalstatus = await vehicles_services_1.vehiclesServices.updateStatus('available', bookingdata.vehicle_id);
        const vehicleData = vehicale.rows[0].availability_status;
        const vehicleWithInfo = {
            ...booking.rows[0],
            vehicle: {
                availability_status: vehicleData
            }
        };
        if (status == "cancelled") {
            res.status(200).json({
                "success": true,
                "message": "Booking cancelled successfully",
                "data": booking.rows[0]
            });
        }
        else {
            res.status(200).json({
                "success": true,
                "message": "Booking marked as returned. Vehicle is now available",
                "data": vehicleWithInfo
            });
        }
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const getallBookings = async (req, res) => {
    try {
        const User = req.user;
        const userResult = await user_services_1.userServices.getUserByEmail(User.email);
        if (userResult.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid user"
            });
        }
        const loggedInUser = userResult.rows[0];
        let result;
        if (loggedInUser.role === "admin") {
            result = await bookings_services_1.bookingServices.getAllBookings();
        }
        else {
            result = await bookings_services_1.bookingServices.getBookingsByCustomerId(loggedInUser.id);
        }
        const bookings = result.rows;
        const nestedBookings = await Promise.all(bookings.map(async (b) => {
            const customerRes = await user_services_1.userServices.getSingelUser(b.customer_id);
            const vehicleRes = await vehicles_services_1.vehiclesServices.getSingleVehicle(b.vehicle_id);
            return {
                id: b.id,
                rent_start_date: b.rent_start_date,
                rent_end_date: b.rent_end_date,
                total_price: b.total_price,
                status: b.status,
                customer: {
                    name: customerRes.rows[0]?.name || "Unknown",
                    email: customerRes.rows[0]?.email || "Unknown"
                },
                vehicle: {
                    vehicle_name: vehicleRes.rows[0]?.vehicle_name || "Unknown",
                    registration_number: vehicleRes.rows[0]?.registration_number || "Unknown"
                }
            };
        }));
        return res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data: nestedBookings
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.bookingController = {
    createBooking,
    getallBookings,
    updateBooking
};
