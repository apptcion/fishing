import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3000; // 👈 CloudType이 주는 PORT 사용
  await app.listen(port, '0.0.0.0');     // 👈 반드시 0.0.0.0 지정!
}
bootstrap();
