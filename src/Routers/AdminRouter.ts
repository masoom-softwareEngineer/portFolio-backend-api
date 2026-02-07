import express from 'express'
const AdminRouter = express.Router()
import { CreateController } from '../Controllers/AdminController.js'
import { getData } from '../Controllers/AdminGetDataController.js'
import { ContactUs } from '../Controllers/contactUsController.js'
import { upsertGrowthData , getGrowth} from '../Controllers/growthData.js'
AdminRouter.post('/create/data', CreateController)
AdminRouter.get('/get/data', getData)
AdminRouter.post('/contactus', ContactUs)
AdminRouter.post('/upsertGrowthData', upsertGrowthData)
AdminRouter.get('/getGrowthdata', getGrowth)
export default AdminRouter;