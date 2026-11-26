import express from 'express'
import { protect } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';
import { uploadFile } from '../controllers/uploadController.js';
const router = express.Router();

router.post('/upload_Profile',protect ,upload.single('file') ,uploadFile)

export default router 