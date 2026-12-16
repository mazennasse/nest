import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {

    async list(){
        return {product1:{name:"iphone",price:1000},product2:{name:"laptop",price:50000}}
    }


}
