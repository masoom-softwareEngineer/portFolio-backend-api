import express from 'express'
const AdminRouter = express.Router()
import { CreateController } from '../Controllers/AdminController.js'
AdminRouter.post('/create/data', CreateController)
export default AdminRouter;