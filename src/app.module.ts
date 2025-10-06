import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from './user.schema';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://root:rootStac1234@cluster0.f6uqu.mongodb.net/fishing'),
    MongooseModule.forFeature([{ name: 'User', schema: UserSchema }]),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'), // public 폴더 지정
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
