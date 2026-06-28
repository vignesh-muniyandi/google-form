import express from 'express'
import upload from '../middleware/upload.js'
import {
  createIntern,
  getAllInterns,
  getInternById,
  deleteIntern,
} from '../controllers/internController.js'

const router = express.Router()

router.post(
  '/',
  upload.fields([
    { name: 'aadharFile', maxCount: 1 },
    { name: 'panFile', maxCount: 1 },
  ]),
  createIntern
)
router.get('/', getAllInterns)
router.get('/:id', getInternById)
router.delete('/:id', deleteIntern)

export default router
