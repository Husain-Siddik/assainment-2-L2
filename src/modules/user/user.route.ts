import { Router } from "express";
import { usercontrollers } from "./user.controller";
import auth from "../../middleware/auth";


const router = Router();

// router.post('/',usercontrollers.createuser)

router.get('/',auth("admin"), usercontrollers.getAlluser)
router.get('/:userId', usercontrollers.getSingeluser)
router.put('/:userId',auth("admin","customer"),usercontrollers.updateUser)
router.delete('/:userId',auth("admin"),usercontrollers.deleteuser)


export  const userRouter = router

