import multer from 'multer';
import { ValidationError } from '@shared/errors';

const storage = multer.memoryStorage();

const fileFilter = (req: any, file: any, cb: any) => {
  const allowedMimetypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (allowedMimetypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ValidationError('Tipo de archivo no permitido. Solo se aceptan imágenes JPEG, PNG y WebP.', [
      { field: file.fieldname, message: 'Formato inválido' },
    ]), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});
