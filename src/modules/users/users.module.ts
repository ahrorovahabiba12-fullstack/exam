import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from '../../config/database/prisma.module';
import { JwtConfigModule } from '../../config/jwt/jwt.module';

@Module({
  imports: [
    PrismaModule,
    JwtConfigModule,
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}