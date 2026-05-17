import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface Restaurant {
    name: string;
    address: string;
    phone: string;
}

export interface RestaurantData {
    restaurants: Restaurant[];
    // JSON을 객체로 변환할 때 키 이름 그대로 매핑
}

@Injectable()
export class RestaurantService {
    private filePath = path.join(__dirname, '../../src/backend/data/restaurant.json');
    constructor() {
        console.log(this.filePath);
    }

    // return RestaurantData
    private getData(): RestaurantData {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(raw);
    }

    private saveData(data : RestaurantData) : void {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }

    getRestaurantList(): RestaurantData {
        return this.getData();
    }

    getRestaurant(restaurantName: string): Restaurant[] {
        let result = this.getData().restaurants;
        result = result.filter(r => r.name === restaurantName);
        // typescript infers result as [], so return type must be []

        return result;
    }

    addRestaurant(newRestaurant: Restaurant): Restaurant | null {
        const data = this.getData();
        if(data.restaurants.some(r => r.name === newRestaurant.name)) {
            return null;
        }

        data.restaurants.push(newRestaurant);
        this.saveData(data);

        return newRestaurant;
    }

    deleteRestaurant(restaurantName:string): Restaurant[] | null {
        const data = this.getData();
        const dataToDelete = data.restaurants.filter(r => r.name === restaurantName);

        if (dataToDelete.length === 0) {
            return null;
        }

        data.restaurants = data.restaurants.filter(
            r => r.name !== restaurantName
        ); // typescript infer filter to give out []

        this.saveData(data);
        return dataToDelete;
    }

    updateRestaurant(restaurantName:string, updateData: Restaurant): Restaurant | null {
        const data = this.getData();
        const restaurant = data.restaurants.find(
            r => r.name === restaurantName
        );

        if(!restaurant) {
            return null;
        }

        if (updateData.name !== null) {
            restaurant.name = updateData.name;
        }

        if (updateData.address !== null) {
            restaurant.address = updateData.address;
        }

        if (updateData.phone !== null) {
            restaurant.phone = updateData.phone;
        }

        this.saveData(data);
        return restaurant;
    }
}
