import {
    Injectable,
    Logger,
    OnModuleDestroy,
    OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '..';
import { Actions, Gender, Resources, Roles } from '../../common/enum';
import { Crypt } from '../../infrastructure/Crypt';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(PrismaService.name);

    constructor() {
        const adapter = new PrismaPg({
            connectionString: env.DB_URI,
        });

        super({ adapter });
    }

    private async initializeRoles(): Promise<void> {
        for (const role of Object.values(Roles)) {
            const existingRole = await this.roles.findUnique({
                where: {
                    title: role,
                },
            });

            if (!existingRole) {
                await this.roles.create({
                    data: {
                        title: role,
                    },
                });
            }
        }

        this.logger.log('Roles initialized');
    }

    private async initializePermissions(): Promise<void> {
        for (const resource of Object.values(Resources)) {
            for (const action of Object.values(Actions)) {
                const existingPermission = await this.permissions.findUnique({
                    where: {
                        resource_action: {
                            resource,
                            action,
                        },
                    },
                });

                if (!existingPermission) {
                    await this.permissions.create({
                        data: {
                            resource,
                            action,
                        },
                    });
                }
            }
        }

        this.logger.log('Permissions initialized');
    }

    private async initializeRolePermissions(): Promise<void> {
        const superAdminRole = await this.roles.findUnique({
            where: {
                title: Roles.SUPERADMIN,
            },
        });

        const userRole = await this.roles.findUnique({
            where: {
                title: Roles.USER,
            },
        });

        if (!superAdminRole || !userRole) {
            throw new Error('Required roles not found');
        }

        const permissions = await this.permissions.findMany();

        for (const permission of permissions) {
            const existing = await this.rolePermissions.findUnique({
                where: {
                    role_id_permission_id: {
                        role_id: superAdminRole.id,
                        permission_id: permission.id,
                    },
                },
            });

            if (!existing) {
                await this.rolePermissions.create({
                    data: {
                        role_id: superAdminRole.id,
                        permission_id: permission.id,
                    },
                });
            }
        }

        const userResources = [
            Resources.DICTIONARY,
            Resources.WORD,
            Resources.MEANING,
            Resources.EXAMPLE,
            Resources.PRONUNCIATION_CATEGORY,
            Resources.PRONUNCIATION,
        ];

        for (const permission of permissions) {
            if (
                userResources.includes(permission.resource as Resources) &&
                permission.action === Actions.READ
            ) {
                const existing = await this.rolePermissions.findUnique({
                    where: {
                        role_id_permission_id: {
                            role_id: userRole.id,
                            permission_id: permission.id,
                        },
                    },
                });

                if (!existing) {
                    await this.rolePermissions.create({
                        data: {
                            role_id: userRole.id,
                            permission_id: permission.id,
                        },
                    });
                }
            }
        }

        this.logger.log('Role permissions initialized');
    }

    private async initializeSuperAdmin(): Promise<void> {
        const existingUser = await this.users.findUnique({
            where: {
                username: env.SUPERADMIN.USERNAME,
            },
        });

        if (existingUser) {
            this.logger.log('SuperAdmin already exists');
            return;
        }

        const hashedPassword = await Crypt.hash(
            env.SUPERADMIN.PASSWORD,
        );

        await this.users.create({
            data: {
                username: env.SUPERADMIN.USERNAME,
                password: hashedPassword,
                first_name: env.SUPERADMIN.FIRST_NAME,
                last_name: env.SUPERADMIN.LAST_NAME,
                gender: env.SUPERADMIN.GENDER as Gender,
                birth_date: new Date(env.SUPERADMIN.BIRTH_DATE),
                phone_number: env.SUPERADMIN.PHONE_NUMBER,

                userRoles: {
                    create: {
                        role: {
                            connect: {
                                title: Roles.SUPERADMIN,
                            },
                        },
                    },
                },
            },
        });

        this.logger.log('SuperAdmin created');
    }

    async onModuleInit(): Promise<void> {
        await this.$connect();
        this.logger.log('Database connected');

        await this.initializeRoles();
        await this.initializePermissions();
        await this.initializeRolePermissions();
        await this.initializeSuperAdmin();
    }

    async onModuleDestroy(): Promise<void> {
        await this.$disconnect();
        this.logger.log('Database disconnected');
    }
}
