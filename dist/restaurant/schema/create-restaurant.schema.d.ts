import { z } from 'zod';
export declare const createRestaurantSchema: z.ZodObject<{
    name: z.ZodString;
    address: z.ZodString;
    phone: z.ZodString;
}, z.core.$strip>;
export type CreateRestaurantSchemaDto = z.infer<typeof createRestaurantSchema>;
