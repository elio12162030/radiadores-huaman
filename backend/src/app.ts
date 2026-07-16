import express, { Application, Request, Response, NextFunction } from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import morgan from 'morgan';
import { corsOptions } from '@config/cors';
import { errorHandler } from '@interface/middleware/errorHandler.middleware';
import apiRoutes from '@interface/routes/index';
import { env } from '@config/env';

export function createApp(): Application {
  const app = express();

  // ─────────────────────────────────────────────────────────────────────
  // Security Middleware
  // ─────────────────────────────────────────────────────────────────────
  app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: env.NODE_ENV === 'production' ? undefined : false,
  }));
  app.use(cors(corsOptions));

  // ─────────────────────────────────────────────────────────────────────
  // Body Parsing & Utilities
  // ─────────────────────────────────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());
  app.use(compression());

  // ─────────────────────────────────────────────────────────────────────
  // Logging
  // ─────────────────────────────────────────────────────────────────────
  if (env.NODE_ENV !== 'test') {
    app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
  }

  // ─────────────────────────────────────────────────────────────────────
  // Root Route — API Info
  // ─────────────────────────────────────────────────────────────────────
  const apiInfo = (_req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      name: 'Radiadores Huamán API',
      version: 'v1',
      status: 'online',
      environment: env.NODE_ENV,
      endpoints: {
        health:      `${env.API_URL}/api/v1/health`,
        auth:        `${env.API_URL}/api/v1/auth`,
        products:    `${env.API_URL}/api/v1/products`,
        categories:  `${env.API_URL}/api/v1/categories`,
        brands:      `${env.API_URL}/api/v1/brands`,
        cart:        `${env.API_URL}/api/v1/cart`,
        orders:      `${env.API_URL}/api/v1/orders`,
        quotes:      `${env.API_URL}/api/v1/quotes`,
        reports:     `${env.API_URL}/api/v1/reports`,
      },
      timestamp: new Date().toISOString(),
    });
  };

  app.get('/', apiInfo);
  app.get('/api', apiInfo);
  app.get('/api/v1', apiInfo);
  app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

  // ─────────────────────────────────────────────────────────────────────
  // API Routes
  // ─────────────────────────────────────────────────────────────────────
  app.use('/api/v1', apiRoutes);

  // ─────────────────────────────────────────────────────────────────────
  // 404 Not Found handler
  // ─────────────────────────────────────────────────────────────────────
  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      message: 'Ruta no encontrada.',
      code: 'NOT_FOUND',
      hint: `Usa ${env.API_URL}/api/v1 para ver todos los endpoints disponibles.`,
    });
  });

  // ─────────────────────────────────────────────────────────────────────
  // Global Error Handler (must be last)
  // ─────────────────────────────────────────────────────────────────────
  app.use(errorHandler);

  return app;
}
