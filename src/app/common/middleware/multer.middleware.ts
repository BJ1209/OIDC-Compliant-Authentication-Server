import multer from 'multer';

import APIError from '../utils/api-error.js';

const fileFilter = (_, file: Express.Multer.File, cb) => {
  if (file.fieldname === 'icon') {
    const supportedFileMIMETypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/webp'];
    if (!supportedFileMIMETypes.includes(file.mimetype)) {
      return cb(APIError.badRequest('File type not supported'), false);  // Rejects file
    }
  }
  cb(null, true);  // Accepts file
};

export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});