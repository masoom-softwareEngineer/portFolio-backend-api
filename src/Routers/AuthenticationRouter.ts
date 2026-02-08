import express from 'express'
const authRouter = express.Router()
import { SignupController , LoginController} from '../Controllers/AuthenticationController.js'
authRouter.post('/signup', SignupController)
authRouter.post('/login', LoginController)
export default authRouter;