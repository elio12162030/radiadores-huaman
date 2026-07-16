import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { ExternalServiceError } from '@shared/errors';

export class CloudinaryService {
  private readonly hasCloudinaryConfig: boolean;

  constructor() {
    this.hasCloudinaryConfig = Boolean(
      process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET &&
        process.env.CLOUDINARY_CLOUD_NAME !== 'your-cloud-name' &&
        process.env.CLOUDINARY_API_KEY !== 'your-api-key' &&
        process.env.CLOUDINARY_API_SECRET !== 'your-api-secret'
    );

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadImage(
    fileBuffer: Buffer,
    folder: string = 'products',
    mimetype = 'image/webp'
  ): Promise<{ url: string; publicId: string }> {
    if (!this.hasCloudinaryConfig) {
      if (process.env.NODE_ENV === 'production') {
        throw new ExternalServiceError('Cloudinary', 'Credenciales no configuradas para produccion');
      }
      return this.uploadLocalImage(fileBuffer, folder, mimetype);
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder },
        (error, result) => {
          if (error) {
            return reject(new ExternalServiceError('Cloudinary', error.message));
          }
          if (!result) {
            return reject(new ExternalServiceError('Cloudinary', 'Upload result is empty'));
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );

      uploadStream.end(fileBuffer);
    });
  }

  async deleteImage(publicId: string): Promise<void> {
    if (publicId.startsWith('local/')) {
      const relativePath = publicId.replace(/^local\//, '');
      const filePath = path.resolve(process.cwd(), 'uploads', relativePath);
      await fs.rm(filePath, { force: true });
      return;
    }

    try {
      const result = await cloudinary.uploader.destroy(publicId);
      if (result.result !== 'ok' && result.result !== 'not_found') {
        throw new Error(`Failed to delete image: ${result.result}`);
      }
    } catch (error: any) {
      throw new ExternalServiceError('Cloudinary', error.message);
    }
  }

  private async uploadLocalImage(
    fileBuffer: Buffer,
    folder: string,
    mimetype: string
  ): Promise<{ url: string; publicId: string }> {
    const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
    const extensionByMime: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
    };
    const extension = extensionByMime[mimetype] || 'webp';
    const fileName = `${randomUUID()}.${extension}`;
    const relativePath = path.join(safeFolder, fileName);
    const uploadDir = path.resolve(process.cwd(), 'uploads', safeFolder);
    const filePath = path.join(uploadDir, fileName);

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(filePath, fileBuffer);

    const publicPath = relativePath.replace(/\\/g, '/');
    const apiUrl = process.env.API_URL || `http://localhost:${process.env.PORT || 6502}`;

    return {
      url: `${apiUrl}/uploads/${publicPath}`,
      publicId: `local/${publicPath}`,
    };
  }
}
