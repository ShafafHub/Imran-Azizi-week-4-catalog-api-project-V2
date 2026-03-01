import express from 'express'
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js'
import { authenticate } from '../middleware/auth.js'
import { categoryValidation } from '../middleware/validation.js'

const router = express.Router()

router.get('/', getAllCategories)
router.get('/:id', getCategoryById)
router.post('/', authenticate, categoryValidation, createCategory)
router.put('/:id', authenticate, categoryValidation, updateCategory)
router.delete('/:id', authenticate, deleteCategory)

export default router