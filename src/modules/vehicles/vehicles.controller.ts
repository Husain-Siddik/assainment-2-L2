import { Request, Response } from "express";
import { vehiclesServices } from "./vehicles.services";

const createVehicle = async (req: Request, res: Response) => {

    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = req.body

    try {
        const result = await vehiclesServices.createVehicle(vehicle_name, type, registration_number, daily_rent_price, availability_status);

        res.status(201).json({
            "success": true,
            "message": "vehicle inserted succesful",
            "data": result.rows[0]
        })


    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        })

    }

}

const getAllVehicles = async (req: Request, res: Response) => {

    try {
        const result = await vehiclesServices.getAllVehicles();

        if (result.rows.length) {
            res.status(200).json({
                "success": true,
                "message": "Vehicles retrieved successfully",
                "data": result.rows[0]
            })
        }else{
            res.status(200).json({
                "success": true,
                "message": "No vehicles found",
                "data": result.rows
            })
        }



    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        })
    }
}

const getSingleVehicle = async (req: Request, res: Response) => {
    try {
        const result = await vehiclesServices.getSingleVehicle(req.params.vehicleId as string);

       if (result.rows.length) {
            res.status(200).json({
                "success": true,
                "message": "Vehicles retrieved successfully",
                "data": result.rows[0]
            })
        }else{
            res.status(200).json({
                "success": true,
                "message": "No vehicles found",
                "data": result.rows
            })
        }


    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        })
    }
}

const updateVahicle = async (req: Request, res: Response) => {

    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = req.body

    try {
        const result = await vehiclesServices.updateVahicle(vehicle_name, type, registration_number, daily_rent_price, availability_status, req.params.vehicleId as string);

        res.status(201).json({
            "success": true,
            "message": "Vehicle updated successfully",
            "data": result.rows[0]
        })


    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        })

    }


}


const deleteVehicle = async (req: Request, res: Response) => {

    try {

        const result = await vehiclesServices.deleteVehicle(req.params.vehicleId!)

        if (result.rowCount == 0) {
            res.status(200).json({
                "success": false,
                "message": "vehicle not found ",

            })
        } else {
            res.status(200).json({
                "success": true,
                "message": "vehicle deleted successfully",
            })
        }


    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        })
    }

}

export const vehiclesControllers = {
    createVehicle,
    getAllVehicles,
    getSingleVehicle,
    updateVahicle,
    deleteVehicle
}