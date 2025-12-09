import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AuthService } from './auth.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(5005);
  console.log('Auth Service running on http://localhost:5005');

  const authService = app.get(AuthService);
  authService.autoRegisterInDiscovery();
}
bootstrap();
