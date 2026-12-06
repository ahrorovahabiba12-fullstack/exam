import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { PronunciationCategoriesService } from './pronunciation-categories.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('pronunciation-categories')
export class PronunciationCategoriesController {
  constructor(
    private readonly pronunciationCategoriesService: PronunciationCategoriesService,
  ) { }

  @Post()
  @AccessPermissions(Resources.PRONUNCIATION_CATEGORY, Actions.CREATE)
  create(
    @Body() createPronunciationCategoryDto: CreatePronunciationCategoryDto,
  ) {
    return this.pronunciationCategoriesService.create(
      createPronunciationCategoryDto,
    );
  }

  @Get()
  @AccessPermissions(Resources.PRONUNCIATION_CATEGORY, Actions.READ)
  findAll() {
    return this.pronunciationCategoriesService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.PRONUNCIATION_CATEGORY, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationCategoriesService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.PRONUNCIATION_CATEGORY, Actions.UPDATE)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePronunciationCategoryDto: UpdatePronunciationCategoryDto,
  ) {
    return this.pronunciationCategoriesService.update(
      id,
      updatePronunciationCategoryDto,
    );
  }

  @Delete(':id')
  @AccessPermissions(Resources.PRONUNCIATION_CATEGORY, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationCategoriesService.remove(id);
  }
}