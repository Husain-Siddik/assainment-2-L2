import { vehiclesServices } from './../vehicles/vehicles.services';
import { userServices } from './../user/user.services';
import { Request, Response } from "express";
import { bookingServices } from "./bookings.services";



// date formetter 
// const formatDate = (date: Date | string) => {
//   if (!date) return null;
//   return date.toISOString().slice(0, 10); // YYYY-MM-DD
// };

const createBooking = async (req: Request, res: Response) => {

    const { customer_id, vehicle_id, rent_start_date, rent_end_date
    } = req.body

    // const endDate =formatDate(rent_end_date) 
    // const startDate =formatDate(rent_start_date) 




    const diffMs: number = new Date(rent_end_date).getTime() - new Date(rent_start_date).getTime();

    const totalDays: number = diffMs / (1000 * 60 * 60 * 24);

    try {

        const vehicaleresult = await vehiclesServices.getSingleVehicle(vehicle_id)

        const { vehicle_name, daily_rent_price } = vehicaleresult.rows[0]

        const total_price = daily_rent_price * totalDays

        //------

        const result = await bookingServices.createBooking(customer_id, vehicle_id, rent_start_date, rent_end_date, total_price);

        const data = result.rows[0]

        const responsedata = {
            ...data,
            vehicle: {
                vehicle_name: vehicle_name,
                daily_rent_price: daily_rent_price
            }
        }

        res.status(201).json({
            "success": true,
            "message": "Booking created successfully",
            "data": responsedata
        })


    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        })

    }

}

const getallBookings = async (req: Request, res: Response) => {
    try {
        const bookingResult = await bookingServices.getAllBookings();
        const bookings = bookingResult.rows;

        const data = await Promise.all(
            bookings.map(async (b) => {
                // Customer 
                const customer = await userServices.getSingelUser(b.customer_id.toString());
                const customerData = customer.rows[0];

                // Vehicle info fetch
                const vehicle = await vehiclesServices.getSingleVehicle(b.vehicle_id.toString());
                const vehicleData = vehicle.rows[0];

                // Dates fromate 
                const formatDate = (date: string | Date) => new Date(date).toISOString().slice(0, 10);

                return {
                    ...b,
                    rent_start_date: formatDate(b.rent_start_date),
                    rent_end_date: formatDate(b.rent_end_date),
                    customer: {
                        name: customerData.name,
                        email: customerData.email
                    },
                    vehicle: {
                        vehicle_name: vehicleData.vehicle_name,
                        registration_number: vehicleData.registration_number
                    }
                };
            })
        );

        res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateBooking = async (req: Request, res: Response) => {
    try {

        const { status } = req.body;

        const result = await bookingServices.updateBooking(status, req.params.bookingId!)
        const booking = await bookingServices.getsingelboking(req.params.bookingId!)
        const bookingdata = booking.rows[0]

        const vehicale = await vehiclesServices.getSingleVehicle(bookingdata.vehicle_id)
        const updateVehicalstatus = await vehiclesServices.updateStatus('available',bookingdata.vehicle_id)

        const vehicleData = vehicale.rows[0].availability_status


        const vehicleWithInfo = {
            ...booking.rows[0],
            vehicle: {
                availability_status: vehicleData
            }
        
    }


        if (status == "cancelled") {
        res.status(200).json({
            "success": true,
            "message": "Booking cancelled successfully",
            "data": booking.rows[0]
        })

    } else {

        res.status(200).json({
            "success": true,
            "message": "Booking marked as returned. Vehicle is now available",
            "data": vehicleWithInfo
        })

    }


} catch (error: any) {
    res.status(500).json({
        "success": false,
        "message": error.message,
    })
}
}


export const bookingController = {
    createBooking,
    getallBookings,
    updateBooking
}