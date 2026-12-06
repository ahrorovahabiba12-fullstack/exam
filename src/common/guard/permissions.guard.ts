import {
    CanActivate,
    ExecutionContext,
    ForbiddenException,
    Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../config/database/prisma.service';
import { PERMISSIONS_KEY } from '../decorator/access-permissions.decorator';
import { Resources, Actions } from '../enum';

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly prisma: PrismaService,
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const requiredPermission = this.reflector.getAllAndOverride<{
            resource: Resources;
            action: Actions;
        }>(PERMISSIONS_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (!requiredPermission) {
            return true;
        }

        const req = context.switchToHttp().getRequest();
        const user = req.user;

        if (!user) {
            throw new ForbiddenException('Foydalanuvchi topilmadi');
        }

        const hasPermission = await this.prisma.rolePermissions.findFirst({
            where: {
                role: {
                    title: user.role,
                },
                permission: {
                    resource: requiredPermission.resource,
                    action: requiredPermission.action,
                },
            },
        });

        if (!hasPermission) {
            throw new ForbiddenException('Ruxsat etilmagan foydalanuvchi');
        }

        return true;
    }
}