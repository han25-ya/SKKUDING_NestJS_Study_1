import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  Render,
  UsePipes,
} from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { ZodValidationPipe } from './pipes/zod-validation.pipe';
import { createRestaurantSchema } from './schema/create-restaurant.schema';

@Controller()
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  // 전체 조회
  @Get()
  @Render('index')
  async findAll() {
    const content = await this.restaurantService.findAll();
    return { content, pageTitle: 'Home' };
  }

  // 단건 조회
  @Get('restaurant/:name')
  @Render('index')
  async findOne(@Param('name') name: string) {
    const content = await this.restaurantService.findOne(name);
    return { content, pageTitle: content.name };
  }

  // 추가 페이지
  @Get('table')
  @Render('add')
  getAddPage() {
    return { editing: false };
  }

  // 생성
  @Post('table')
  @Render('index')
  @UsePipes(new ZodValidationPipe(createRestaurantSchema))
  async create(@Body() dto: CreateRestaurantDto) {
    const content = await this.restaurantService.create(dto);
    return { content, pageTitle: content.name };
  }

  // 수정
  @Patch('retable')
  @Render('index')
  async update(
    @Query('name') name: string,
    @Query('address') address: string,
    @Query('phone') phone: string,
  ) {
    const dto: UpdateRestaurantDto = { address, phone };
    const content = await this.restaurantService.update(name, dto);
    return { content, pageTitle: content.name };
  }

  // 삭제
  @Delete('delete-restaurant/:name')
  @Render('index')
  async remove(@Param('name') name: string) {
    const content = await this.restaurantService.remove(name);
    return { content };
  }
}
