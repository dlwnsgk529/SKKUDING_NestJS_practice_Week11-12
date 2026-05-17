import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Patch, Post, Query } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import type {Restaurant} from './restaurant.service';

//return restaurant list
@Controller('restaurant')
export class RestaurantController {
    constructor(private readonly restaurantService: RestaurantService) {}

    @Get()
    getRestaurantList() {
        try {
            const result = this.restaurantService.getRestaurantList();
            return {success: true, data: result};
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Get('search')
    getRestaurant(@Query('restaurantName') restaurantName:string) {
        try {
            const result = this.restaurantService.getRestaurant(restaurantName);

            if (result.length === 0) {
                throw new HttpException('해당 맛집 정보가 존재하지 않습니다.', HttpStatus.NOT_FOUND);
            }
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Post()
    @HttpCode(201)
    addRestaurant(@Body() newRestaurant: Restaurant) {
        try {
            const result = this.restaurantService.addRestaurant(newRestaurant);
            if (result === null) {
                throw new HttpException('이미 해당 맛집 정보가 존재합니다.', HttpStatus.CONFLICT);
            }
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Delete()
    deleteRestaurant(@Query('restaurantName') restaurantName: string) {
        // restaurantName을 string으로 타입 정의
        // TypeScript가 req.query 객체를 string | string[] | ParsedQs | ParsedQs[] | undefined로 추론함
        // 그래서 안에 있는 속성을 string으로 정의
        try {
            const result = this.restaurantService.deleteRestaurant(restaurantName);
            if (result === null) {
                throw new HttpException('해당 맛집 정보가 존재하지 않습니다.', HttpStatus.NOT_FOUND);
            }
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Patch()
    updateRestaurant(@Query('restaurantName') restaurantName: string, @Body() updateData: Restaurant) {
        try {
            const result = this.restaurantService.updateRestaurant(restaurantName, updateData);
            if (result === null) {
                throw new HttpException('해당 맛집 정보가 존재하지 않습니다.', HttpStatus.NOT_FOUND);
            }
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
