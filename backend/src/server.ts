import './config/env'; // Validate env variables BEFORE anything else
import { createApp } from './app';
import { prisma } from '@infrastructure/database/prisma.client';
import { env } from '@config/env';

const app = createApp();

async function bootstrap() {
  try {
    // Test database connection
    await prisma.$connect();
    console.log('✅ Conexión a la base de datos establecida correctamente.');

    const server = app.listen(env.PORT, () => {
      console.log(`🚀 Servidor de Radiadores Huamán iniciado.`);
      console.log(`   ► Entorno:  ${env.NODE_ENV}`);
      console.log(`   ► Puerto:   ${env.PORT}`);
      console.log(`   ► API URL:  ${env.API_URL}/api/v1`);
      console.log(`   ► Health:   ${env.API_URL}/api/v1/health`);
    });

    // Graceful shutdown handlers
    const gracefulShutdown = async (signal: string) => {
      console.log(`\n🛑 Señal ${signal} recibida. Iniciando cierre ordenado...`);
      server.close(async () => {
        await prisma.$disconnect();
        console.log('✅ Conexión a la base de datos cerrada. Servidor detenido.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    process.on('unhandledRejection', (reason: unknown) => {
      console.error('💥 unhandledRejection:', reason);
      process.exit(1);
    });

    process.on('uncaughtException', (error: Error) => {
      console.error('💥 uncaughtException:', error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

bootstrap();
