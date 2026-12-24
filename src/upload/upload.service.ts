import { Injectable, BadRequestException } from '@nestjs/common';
import sharp from 'sharp';
import { unlink } from 'fs/promises';

@Injectable()
export class UploadService {
  // Обрабатывает сохранённый Multer'ом файл - сжимает изображение и возвращает публичную ссылку
  async processUploadedFile(file: Express.Multer.File): Promise<{ url: string }> {
    try {
      const compressed = await sharp(file.path)
        .resize({ width: 1920, withoutEnlargement: true })
        .jpeg({ quality: 80 })
        .toBuffer();

      // Перезаписываем исходный файл сжатой версией
      await sharp(compressed).toFile(file.path);
    } catch {
      // Если сжатие не удалось (файл не изображение или повреждён) - удаляем сохранённый файл
      await unlink(file.path).catch(() => {});
      throw new BadRequestException('Failed to process image');
    }

    // Публичная ссылка - файлы из public/ раздаются по /uploads/
    return { url: `/uploads/${file.filename}` };
  }
}