import express from 'express'
const AdminRouter = express.Router()
import { CreateController } from '../Controllers/AdminController.js'
import { getData } from '../Controllers/AdminGetDataController.js'
AdminRouter.post('/create/data', CreateController)
AdminRouter.get('/get/data', getData)
export default AdminRouter;