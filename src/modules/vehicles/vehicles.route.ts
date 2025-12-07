import { Router } from "express";
import { vehiclesControllers } from "./vehicles.controller";
import auth from "../../middleware/auth";



const router = Router();

router.post('/' ,vehiclesControllers.createVehicle)
router.get('/', auth("admin","customer"),vehiclesControllers.getAllVehicles)
router.get('/:vehicleId',vehiclesControllers.getSingleVehicle)
router.put('/:vehicleId',vehiclesControllers.updateVahicle)
router.delete('/:vehicleId',vehiclesControllers.deleteVehicle)



export  const vehiclesRouter = router