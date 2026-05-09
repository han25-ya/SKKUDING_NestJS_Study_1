import { z } from 'zod';

export const createRestaurantSchema = z.object({
  name: z.string().min(1, '맛집 이름은 필수입니다.'),
  address: z.string().min(1, '맛집 주소는 필수입니다.'),
  phone: z.string().min(1, '맛집 전화번호는 필수입니다.'),
});

export type CreateRestaurantSchemaDto = z.infer<typeof createRestaurantSchema>;