import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';

@Injectable()
export class RestaurantService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.restaurant.findMany();
  }

  async findOne(name: string) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { name },
    });
    if (!restaurant) {
      throw new NotFoundException(`맛집 '${name}' 정보가 존재하지 않습니다.`);
    }
    return restaurant;
  }

  async create(dto: CreateRestaurantDto) {
    const existing = await this.prisma.restaurant.findUnique({
      where: { name: dto.name },
    });
    if (existing) {
      throw new ConflictException(`맛집 '${dto.name}' 정보가 이미 존재합니다.`);
    }
    return this.prisma.restaurant.create({ data: dto });
  }

  async update(name: string, dto: UpdateRestaurantDto) {
    await this.findOne(name);
    return this.prisma.restaurant.update({
      where: { name },
      data: dto,
    });
  }

  async remove(name: string) {
    await this.findOne(name);
    return this.prisma.restaurant.delete({ where: { name } });
  }
}
