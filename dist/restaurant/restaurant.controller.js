"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantController = void 0;
const common_1 = require("@nestjs/common");
const restaurant_service_1 = require("./restaurant.service");
const create_restaurant_dto_1 = require("./dto/create-restaurant.dto");
const zod_validation_pipe_1 = require("./pipes/zod-validation.pipe");
const create_restaurant_schema_1 = require("./schema/create-restaurant.schema");
let RestaurantController = class RestaurantController {
    constructor(restaurantService) {
        this.restaurantService = restaurantService;
    }
    async findAll() {
        const content = await this.restaurantService.findAll();
        return { content, pageTitle: 'Home' };
    }
    async findOne(name) {
        const content = await this.restaurantService.findOne(name);
        return { content, pageTitle: content.name };
    }
    getAddPage() {
        return { editing: false };
    }
    async create(dto) {
        const content = await this.restaurantService.create(dto);
        return { content, pageTitle: content.name };
    }
    async update(name, address, phone) {
        const dto = { address, phone };
        const content = await this.restaurantService.update(name, dto);
        return { content, pageTitle: content.name };
    }
    async remove(name) {
        const content = await this.restaurantService.remove(name);
        return { content };
    }
};
exports.RestaurantController = RestaurantController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Render)('index'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RestaurantController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('restaurant/:name'),
    (0, common_1.Render)('index'),
    __param(0, (0, common_1.Param)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RestaurantController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('table'),
    (0, common_1.Render)('add'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RestaurantController.prototype, "getAddPage", null);
__decorate([
    (0, common_1.Post)('table'),
    (0, common_1.Render)('index'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(create_restaurant_schema_1.createRestaurantSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_restaurant_dto_1.CreateRestaurantDto]),
    __metadata("design:returntype", Promise)
], RestaurantController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)('retable'),
    (0, common_1.Render)('index'),
    __param(0, (0, common_1.Query)('name')),
    __param(1, (0, common_1.Query)('address')),
    __param(2, (0, common_1.Query)('phone')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], RestaurantController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('delete-restaurant/:name'),
    (0, common_1.Render)('index'),
    __param(0, (0, common_1.Param)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RestaurantController.prototype, "remove", null);
exports.RestaurantController = RestaurantController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [restaurant_service_1.RestaurantService])
], RestaurantController);
//# sourceMappingURL=restaurant.controller.js.map