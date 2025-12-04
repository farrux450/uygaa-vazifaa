import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { LikesModule } from './likes/likes.module';
import { CheckoutModule } from './checkout/checkout.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/orders.module';
import { ReviewsModule } from './reviews/reviews.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [AuthModule, UsersModule, CategoriesModule, ProductsModule, LikesModule, CheckoutModule, CartModule, OrdersModule, ReviewsModule, CommonModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
