import { MongooseModule } from '@nestjs/mongoose';
import { Verify, VerifySchema } from './schemas/verify.schema';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Verify.name, schema: VerifySchema }
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}





