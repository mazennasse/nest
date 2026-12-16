import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthenticationController } from './moudles/authentication/authentication.controller.js';
import { AuthenticationMoudle } from './moudles/authentication/authentication.moudles.js';
import { UserMoudle } from './moudles/user/user.moudle.js';
import { ProductModule } from './moudles/product/product.module.js';
import { CategoryModule } from './moudles/category/category.module.js';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath:[".env.development",".env.production"],
      isGlobal:true
    }),


    
MongooseModule.forRoot(process.env.DB_URI as string, {
  onConnectionCreate: (connection: Connection) => {
    connection.on('connected', () => console.log('DB connected❤️'));
    connection.on('open', () => console.log('open'));
    connection.on('disconnected', () => console.log('disconnected'));
    connection.on('reconnected', () => console.log('reconnected'));
    connection.on('disconnecting', () => console.log('disconnecting'));

    return connection;
  },
}),





    
    
    AuthenticationMoudle,
    UserMoudle,
    ProductModule,
    CategoryModule
  ],
    
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
