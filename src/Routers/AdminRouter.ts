import express from 'express'
const AdminRouter = express.Router()
import { CreateController } from '../Controllers/AdminController.js'
import { getData } from '../Controllers/AdminGetDataController.js'
import { ContactUs } from '../Controllers/contactUsController.js'
import { upsertGrowthData } from '../Controllers/growthData.js'
AdminRouter.post('/create/data', CreateController)
AdminRouter.get('/get/data', getData)
AdminRouter.post('/contactus', ContactUs)
AdminRouter.post('/gorwthData', upsertGrowthData)
export default AdminRouter;