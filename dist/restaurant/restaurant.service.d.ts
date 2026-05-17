import { PrismaService } from '../prisma/prisma.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
export declare class RestaurantService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): import("generated/prisma").Prisma.PrismaPromise<{
        id: number;
        name: string;
        address: string;
        phone: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(name: string): Promise<{
        id: number;
        name: string;
        address: string;
        phone: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateRestaurantDto): Promise<{
        id: number;
        name: string;
        address: string;
        phone: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(name: string, dto: UpdateRestaurantDto): Promise<{
        id: number;
        name: string;
        address: string;
        phone: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(name: string): Promise<{
        id: number;
        name: string;
        address: string;
        phone: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
