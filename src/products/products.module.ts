import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Product, ProductSchema } from './entities/product.entity';
import { ProductImage, ProductImageSchema } from './entities/product-image.entity';
import { ProductVariant, ProductVariantSchema } from './entities/product-variant.entity';
import { ProductSpec, ProductSpecSchema } from './entities/product-spec.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Product.name, schema: ProductSchema },
      { name: ProductImage.name, schema: ProductImageSchema },
      { name: ProductVariant.name, schema: ProductVariantSchema },
      { name: ProductSpec.name, schema: ProductSpecSchema },
    ])
  ],
  controllers: [ProductsController],
  providers: [ProductsService]
})
export class ProductsModule {}
