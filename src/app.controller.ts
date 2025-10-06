import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { join } from 'path';
import { Response } from 'express';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './user.schema';
import { Model } from 'mongoose';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, @InjectModel(User.name) private UserModel: Model<UserDocument>) {}

  @Get()
  getHome(@Res() res: Response) {
    return res.sendFile(join(__dirname, '..', 'views', 'index.html'));
  }

  @Post('getInfo')
  async getInfo(@Body() body){
    console.log(body);
    await this.UserModel.create(body);

    return "ok";
  }
}
