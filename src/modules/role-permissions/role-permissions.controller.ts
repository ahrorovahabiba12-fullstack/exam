import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { RolePermissionsService } from './role-permissions.service';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { AccessRoles } from '../../common/decorator/roles.decorator';
import { Roles } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, RolesGuard)
@AccessRoles(Roles.SUPERADMIN)
@Controller('role-permissions')
export class RolePermissionsController {
  constructor(
    private readonly rolePermissionsService: RolePermissionsService,
  ) { }

  @Get('roles')
  findAllRoles() {
    return this.rolePermissionsService.findAllRoles();
  }

  @Get('permissions')
  findAllPermissions() {
    return this.rolePermissionsService.findAllPermissions();
  }

  @Get(':role_id')
  findOneRole(
    @Param('role_id', ParseIntPipe) role_id: number,
  ) {
    return this.rolePermissionsService.findOneRole(role_id);
  }

  @Post(':role_id')
  addPermission(
    @Param('role_id', ParseIntPipe) role_id: number,
    @Body() dto: CreateRolePermissionDto,
  ) {
    return this.rolePermissionsService.addPermission(
      role_id,
      dto.permission_id,
    );
  }

  @Delete(':role_id/:permission_id')
  removePermission(
    @Param('role_id', ParseIntPipe) role_id: number,
    @Param('permission_id', ParseIntPipe) permission_id: number,
  ) {
    return this.rolePermissionsService.removePermission(
      role_id,
      permission_id,
    );
  }
}