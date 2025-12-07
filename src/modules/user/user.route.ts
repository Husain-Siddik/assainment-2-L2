import { Router } from "express";
import { usercontrollers } from "./user.controller";


const router = Router();

// router.post('/',usercontrollers.createuser)

router.get('/', usercontrollers.getAlluser)
router.get('/:userId', usercontrollers.getSingeluser)
router.put('/:userId',usercontrollers.updateUser)
router.delete('/:userId',usercontrollers.deleteuser)


export  const userRouter = router

