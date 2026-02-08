import express from 'express'
const authRouter = express.Router()
import { SignupController } from '../Controllers/AuthenticationController.js'
authRouter.post('/signup', SignupController)
export default authRouter;