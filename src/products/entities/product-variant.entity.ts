import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductVariantDocument = HydratedDocument<ProductVariant>;

@Schema({ timestamps: true })
export class ProductVariant {
  
  @Prop({ required: true })
  color: string;

  @Prop({ required: true })
  storage: string;

  @Prop({ required: true })
  ram: string;

  @Prop({ required: true })
  price: number;

  @Prop({ default: 0 })
  stock: number;
}

export const ProductVariantSchema = SchemaFactory.createForClass(ProductVariant);
