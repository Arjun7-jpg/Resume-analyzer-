// backend/middleware/resumeUpload.js
import multer from 'multer';

// Store file in memory as a buffer (required for pdf-parse & mammoth)
const storage = multer.memoryStorage();

// Accept ONLY PDF and Word documents
const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  const allowedExtensions = ['.pdf', '.doc', '.docx'];
  const ext = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf('.'));

  if (allowedMimes.includes(file.mimetype) && allowedExtensions.includes(ext)) {
    cb(null, true); // accept
  } else {
    cb(new Error('Only PDF and Word (.pdf, .doc, .docx) files are allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5 MB max
});

export default upload;