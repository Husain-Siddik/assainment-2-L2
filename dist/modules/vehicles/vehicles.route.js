"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehiclesRouter = void 0;
const express_1 = require("express");
const vehicles_controller_1 = require("./vehicles.controller");
const auth_1 = __importDefault(require("../../middleware/auth"));
const router = (0, express_1.Router)();
router.post('/', (0, auth_1.default)("admin"), vehicles_controller_1.vehiclesControllers.createVehicle);
router.get('/', vehicles_controller_1.vehiclesControllers.getAllVehicles);
router.get('/:vehicleId', vehicles_controller_1.vehiclesControllers.getSingleVehicle);
router.put('/:vehicleId', (0, auth_1.default)("admin"), vehicles_controller_1.vehiclesControllers.updateVahicle);
router.delete('/:vehicleId', (0, auth_1.default)("admin"), vehicles_controller_1.vehiclesControllers.deleteVehicle);
exports.vehiclesRouter = router;
