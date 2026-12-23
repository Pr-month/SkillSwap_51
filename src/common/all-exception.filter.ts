import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, PayloadTooLargeException } from '@nestjs/common';
import { Response } from 'express';
import { EntityNotFoundError } from 'typeorm';

// @Catch() без аргументов ловит все исключения
@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();

    // EntityNotFoundError → 404 - возникает, когда findOneOrFail() и findOneByIdOrFail() не нашли запись
    if (exception instanceof EntityNotFoundError) {
      return response.status(HttpStatus.NOT_FOUND).json({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'Entity not found',
      });
    }

    // PayloadTooLargeException → 413 - возникает, когда тело запроса или файл превышает лимит
    if (exception instanceof PayloadTooLargeException) {
      return response.status(HttpStatus.PAYLOAD_TOO_LARGE).json({
        statusCode: HttpStatus.PAYLOAD_TOO_LARGE,
        message: 'Payload too large',
      });
    }

    // Ошибка PostgreSQL с кодом 23505 (unique violation) → 409 - приходит как QueryFailedError с полем driverError.code === '23505'; проверяем и сам exception, и вложенный driverError на случай разных обёрток
    const pgCode = (exception as any)?.code ?? (exception as any)?.driverError?.code;

    if (pgCode === '23505') {
      return response.status(HttpStatus.CONFLICT).json({
        statusCode: HttpStatus.CONFLICT,
        message: 'Duplicate value violates unique constraint',
      });
    }

    // Остальные HttpException (400, 401, 403 и т.д.) отдаём как есть
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const res = exception.getResponse();
      const message = typeof res === 'string' ? res : (res as any).message ?? res;
      return response.status(status).json({
        statusCode: status,
        message,
      });
    }

    // Всё остальное - 500, чтобы не отдавать стек/детали, логируем и возвращаем общее сообщение
    console.error(exception);
    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
    });
  }
}