import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  brand: string;

  @Prop({ required: true })
  category: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  basePrice: number; 

  @Prop({ type: [{ type: Types.ObjectId, ref: 'ProductImage' }] })
  images: Types.ObjectId[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'ProductVariant' }] })
  variants: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'ProductSpec' })
  specs: Types.ObjectId;

  @Prop({ default: 0 })
  rating: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
