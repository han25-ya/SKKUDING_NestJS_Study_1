import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Restaurant } from './restaurant.interface';


const dataPath = path.join(__dirname, '..', '..', 'data', 'restaurant.json');

@Injectable()
export class RestaurantService {
  private readData(): Promise<Restaurant[]> {
    return new Promise((resolve) => {
      fs.readFile(dataPath, 'utf8', (err, data) => {
        if (err) resolve([]);
        else resolve(JSON.parse(data) as Restaurant[]);
      });
    });
  }

  private writeData(restaurants: Restaurant[]): Promise<void> {
    return new Promise((resolve, reject) => {
      fs.writeFile(dataPath, JSON.stringify(restaurants, null, 2), (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  async findAll(): Promise<Restaurant[]> {
    return this.readData();
  }

  async findByName(name: string): Promise<Restaurant> {
    const restaurants = await this.readData();
    const restaurant = restaurants.find((r) => r.name === name);
    if (!restaurant) {
      throw new NotFoundException(`맛집 '${name}' 정보가 존재하지 않습니다.`);
    }
    return restaurant;
  }

  async create(dto: CreateRestaurantDto): Promise<Restaurant> {
    const restaurants = await this.readData();
    const existing = restaurants.find((r) => r.name === dto.name);
    if (existing) {
      throw new ConflictException(`맛집 '${dto.name}' 정보가 이미 존재합니다.`);
    }
    restaurants.push(dto);
    await this.writeData(restaurants);
    return dto;
  }

  async update(name: string, dto: UpdateRestaurantDto): Promise<Restaurant> {
    const restaurants = await this.readData();
    const index = restaurants.findIndex((r) => r.name === name);
    if (index === -1) {
      throw new NotFoundException(`맛집 '${name}' 정보가 존재하지 않습니다.`);
    }
    restaurants[index] = { ...restaurants[index], ...dto };
    await this.writeData(restaurants);
    return restaurants[index];
  }

  async remove(name: string): Promise<Restaurant> {
    const restaurants = await this.readData();
    const restaurant = restaurants.find((r) => r.name === name);
    if (!restaurant) {
      throw new NotFoundException(`맛집 '${name}' 정보가 존재하지 않습니다.`);
    }
    const updated = restaurants.filter((r) => r.name !== name);
    await this.writeData(updated);
    return restaurant;
  }
}
