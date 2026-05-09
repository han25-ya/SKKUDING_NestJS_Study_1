// 새로운 branch용 의미없는 주석입니다. - 2024-06-17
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
import { ZodValidationPipe } from './pipes/zod-validation.pipe';
import { createRestaurantSchema } from './schema/create-restaurant.schema';


@Controller()
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Get()
  @Render('index')
  async findAll() {
    const content = await this.restaurantService.findAll();
    return { content, pageTitle: 'Home' };
  }

  @Get('restaurant/:name')
  @Render('index')
  async findOne(@Param('name') name: string) {
    const content = await this.restaurantService.findByName(name);
    return { content, pageTitle: content.name };
  }

  @Get('add-restaurant')
  @Render('add')
  getAddPage() {
    return { editing: false };
  }

  @Post('add-restaurant')
  @Render('index')
  @UsePipes(new ZodValidationPipe(createRestaurantSchema))
  async create(@Body() dto: CreateRestaurantDto) {
    const content = await this.restaurantService.create(dto);
    return { content, pageTitle: content.name };
  }

  @Patch('edit-restaurant')
  @Render('index')
  async update(
    @Query('name') name: string,
    @Query('address') address: string,
    @Query('phone') phone: string,
  ) {
    const content = await this.restaurantService.update(name, { address, phone });
    return { content, pageTitle: content.name };
  }

  @Delete('delete-restaurant/:name')
  @Render('index')
  async remove(@Param('name') name: string) {
    const content = await this.restaurantService.remove(name);
    return { content };
  }
}
