import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
export declare class RestaurantController {
    private readonly restaurantService;
    constructor(restaurantService: RestaurantService);
    findAll(): Promise<{
        content: {
            id: number;
            name: string;
            address: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        pageTitle: string;
    }>;
    findOne(name: string): Promise<{
        content: {
            id: number;
            name: string;
            address: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
        };
        pageTitle: string;
    }>;
    getAddPage(): {
        editing: boolean;
    };
    create(dto: CreateRestaurantDto): Promise<{
        content: {
            id: number;
            name: string;
            address: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
        };
        pageTitle: string;
    }>;
    update(name: string, address: string, phone: string): Promise<{
        content: {
            id: number;
            name: string;
            address: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
        };
        pageTitle: string;
    }>;
    remove(name: string): Promise<{
        content: {
            id: number;
            name: string;
            address: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
}
