import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { JwtConfigModule } from '../jwt/jwt.module';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';

@Global()
@Module({
    imports: [JwtConfigModule],
    providers: [
        PrismaService,
        AuthGuard,
        RolesGuard,
        PermissionsGuard,
    ],
    exports: [
        PrismaService,
        AuthGuard,
        RolesGuard,
        PermissionsGuard,
    ],
})
export class PrismaModule { }