import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { ExamplesService } from './examples.service';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('examples')
export class ExamplesController {
  constructor(private readonly examplesService: ExamplesService) {}

  @Post()
  @AccessPermissions(Resources.EXAMPLE, Actions.CREATE)
  create(@Body() createExampleDto: CreateExampleDto) {
    return this.examplesService.create(createExampleDto);
  }

  @Get()
  @AccessPermissions(Resources.EXAMPLE, Actions.READ)
  findAll() {
    return this.examplesService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.EXAMPLE, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.examplesService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.EXAMPLE, Actions.UPDATE)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateExampleDto: UpdateExampleDto) {
    return this.examplesService.update(id, updateExampleDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.EXAMPLE, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.examplesService.remove(id);
  }
}
