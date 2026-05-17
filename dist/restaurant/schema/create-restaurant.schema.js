"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRestaurantSchema = void 0;
const zod_1 = require("zod");
exports.createRestaurantSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, '맛집 이름은 필수입니다.'),
    address: zod_1.z.string().min(1, '맛집 주소는 필수입니다.'),
    phone: zod_1.z.string().min(1, '맛집 전화번호는 필수입니다.'),
});
//# sourceMappingURL=create-restaurant.schema.js.map