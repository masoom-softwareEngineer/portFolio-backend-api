import express from 'express'
const AIRouter = express.Router()
import { handleAISearch } from '../Controllers/aiSearchController.js'
AIRouter.post('/ai-search', handleAISearch)
export default AIRouter