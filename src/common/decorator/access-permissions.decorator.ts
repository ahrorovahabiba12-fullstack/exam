import { SetMetadata } from '@nestjs/common';

import { Resources, Actions } from '../enum';

export const PERMISSIONS_KEY = 'permissions';

export const AccessPermissions = ( resource: Resources, action: Actions, ) =>
  SetMetadata(PERMISSIONS_KEY, { resource, action });