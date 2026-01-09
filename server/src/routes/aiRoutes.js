import express from 'express'
import { getInsights, getRecommendations } from '../controllers/aiController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

const router = express.Router()

// Apply auth middleware to all routes
router.use(authMiddleware)

router.get('/insights', getInsights)
router.get('/recommendations', getRecommendations)

export default router

