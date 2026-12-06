import {
    Body,
    Controller,
    Post,
    Res,
    Req,
    UnauthorizedException,
} from '@nestjs/common';

import type { Response, Request } from 'express';

import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('signin')
    async signin(
        @Body() signInDto: SignInDto,
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.signin(
            signInDto.username,
            signInDto.password,
            res,
        );
    }

    @Post('refresh')
    async refreshToken(
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token topilmadi');
        }

        return this.authService.refreshToken(refreshToken, res);
    }

    @Post('signout')
    async signOut(@Res({ passthrough: true }) res: Response) {
        return this.authService.signOut(res);
    }
}