import express from 'express'
import { login, getMe } from '../controllers/authController.js'
import { authenticate } from '../middleware/auth.js'
import { loginValidation } from '../middleware/validation.js'

const router = express.Router()

router.post('/login', loginValidation, login)
router.get('/me', authenticate, getMe)

export default router