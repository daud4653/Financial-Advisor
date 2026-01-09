import express from 'express'
import multer from 'multer'
import { uploadStatement, getTransactions, getMonthlySummary, getCategories } from '../controllers/transactionController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

const router = express.Router()

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
})

// Apply auth middleware to all routes
router.use(authMiddleware)

router.post('/upload', upload.single('file'), uploadStatement)
router.get('/', getTransactions)
router.get('/summary', getMonthlySummary)
router.get('/categories', getCategories)

export default router

