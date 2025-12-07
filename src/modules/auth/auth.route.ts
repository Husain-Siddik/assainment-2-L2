import { Router } from 'express';
import { usercontrollers } from '../user/user.controller';
import { authController } from './auth.controller';
const router =Router()


router.post('/signup',usercontrollers.createuser)
router.post('/signin',authController.signin)

export const authRoutes = router