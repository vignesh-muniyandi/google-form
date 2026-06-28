import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'))
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now()
    const sanitized = file.originalname.replace(/\s+/g, '-')
    cb(null, `${timestamp}-${sanitized}`)
  },
})

const fileFilter = (req, file, cb) => {
  const acceptedTypes = ['image/jpeg', 'image/png', 'application/pdf']
  if (acceptedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Unsupported file type. Only JPEG, PNG and PDF are allowed.'), false)
  }
}

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter,
})

export default upload
