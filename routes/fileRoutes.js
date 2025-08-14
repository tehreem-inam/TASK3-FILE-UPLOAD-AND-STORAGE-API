import express from 'express';
import { upload } from '../middleware/multer.middleware.js';
import { uploadFile,getFiles } from '../controller/file.controller.js';
const router = express.Router();

router.post('/upload', upload.array("files", 10), uploadFile); // 'file' is the field name in the form
router.get('/', getFiles);

export default router;