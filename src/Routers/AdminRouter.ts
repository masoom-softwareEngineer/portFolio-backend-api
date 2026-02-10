import express from 'express'
const AdminRouter = express.Router()
import adminMiddleware from '../middleWare/AdminMiddle.js'
import { CreateController } from '../Controllers/AdminController.js'
import { getData , deleteData } from '../Controllers/AdminGetDataController.js'
import { ContactUs } from '../Controllers/contactUsController.js'
import { upsertGrowthData , getGrowth,deleteGrowthdata} from '../Controllers/growthData.js'
AdminRouter.post('/create/data',adminMiddleware, CreateController)
AdminRouter.get('/get/data', getData)
AdminRouter.post('/contactus', ContactUs)
AdminRouter.post('/upsertGrowthData',adminMiddleware, upsertGrowthData)
AdminRouter.get('/getGrowthdata', getGrowth)
AdminRouter.delete('/deleteData/:id',adminMiddleware, deleteData)
AdminRouter.delete('/deleteGrowthdata/:id',adminMiddleware, deleteGrowthdata)
export default AdminRouter;