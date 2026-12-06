import {
  IsInt,
} from 'class-validator';

export class CreateRolePermissionDto {
  @IsInt()
  permission_id!: number;
}