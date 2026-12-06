import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';

@Injectable()
export class RolePermissionsService {
  constructor(private readonly prisma: PrismaService) { }

  async findAllRoles() {
    return this.prisma.roles.findMany({
      include: {
        rolePermissions: {
          include: {
            permission: true,
          },
        },
      },
    });
  }

  async findAllPermissions() {
    return this.prisma.permissions.findMany();
  }

  async findOneRole(role_id: number) {
    const role = await this.prisma.roles.findUnique({
      where: { id: role_id },
      include: {
        rolePermissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  async addPermission(role_id: number, permission_id: number) {
    const role = await this.prisma.roles.findUnique({
      where: { id: role_id },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    const permission = await this.prisma.permissions.findUnique({
      where: { id: permission_id },
    });

    if (!permission) {
      throw new NotFoundException('Permission not found');
    }

    const existing = await this.prisma.rolePermissions.findUnique({
      where: {
        role_id_permission_id: {
          role_id,
          permission_id,
        },
      },
    });

    if (existing) {
      throw new ConflictException('Bu permission role ga oldin biriktirilgan');
    }

    return this.prisma.rolePermissions.create({
      data: {
        role_id,
        permission_id,
      },
      include: {
        role: true,
        permission: true,
      },
    });
  }

  async removePermission(role_id: number, permission_id: number) {
    const existing = await this.prisma.rolePermissions.findUnique({
      where: {
        role_id_permission_id: {
          role_id,
          permission_id,
        },
      },
    });

    if (!existing) {
      throw new NotFoundException('Role permission not found');
    }

    return this.prisma.rolePermissions.delete({
      where: {
        role_id_permission_id: {
          role_id,
          permission_id,
        },
      },
    });
  }
}
