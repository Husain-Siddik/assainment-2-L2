"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehiclesControllers = void 0;
const vehicles_services_1 = require("./vehicles.services");
const createVehicle = async (req, res) => {
    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = req.body;
    try {
        const result = await vehicles_services_1.vehiclesServices.createVehicle(vehicle_name, type, registration_number, daily_rent_price, availability_status);
        res.status(201).json({
            "success": true,
            "message": "vehicle inserted succesful",
            "data": result.rows[0]
        });
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const getAllVehicles = async (req, res) => {
    try {
        const result = await vehicles_services_1.vehiclesServices.getAllVehicles();
        if (result.rows.length) {
            res.status(200).json({
                "success": true,
                "message": "Vehicles retrieved successfully",
                "data": result.rows
            });
        }
        else {
            res.status(200).json({
                "success": true,
                "message": "No vehicles found",
                "data": result.rows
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
const getSingleVehicle = async (req, res) => {
    try {
        const result = await vehicles_services_1.vehiclesServices.getSingleVehicle(req.params.vehicleId);
        if (result.rows.length) {
            res.status(200).json({
                "success": true,
                "message": "Vehicles retrieved successfully",
                "data": result.rows[0]
            });
        }
        else {
            res.status(200).json({
                "success": true,
                "message": "No vehicles found",
                "data": result.rows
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
const updateVahicle = async (req, res) => {
    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = req.body;
    try {
        const result = await vehicles_services_1.vehiclesServices.updateVahicle(vehicle_name, type, registration_number, daily_rent_price, availability_status, req.params.vehicleId);
        res.status(201).json({
            "success": true,
            "message": "Vehicle updated successfully",
            "data": result.rows[0]
        });
    }
    catch (error) {
        res.status(500).json({
            "success": false,
            "message": error.message,
        });
    }
};
const deleteVehicle = async (req, res) => {
    try {
        const result = await vehicles_services_1.vehiclesServices.deleteVehicle(req.params.vehicleId);
        if (result.rowCount == 0) {
            res.status(200).json({
                "success": false,
                "message": "vehicle not found ",
            });
        }
        else {
            res.status(200).json({
                "success": true,
                "message": "vehicle deleted successfully",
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
exports.vehiclesControllers = {
    createVehicle,
    getAllVehicles,
    getSingleVehicle,
    updateVahicle,
    deleteVehicle
};
