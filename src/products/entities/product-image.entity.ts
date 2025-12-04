import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductImageDocument = HydratedDocument<ProductImage>;

@Schema({ timestamps: true })
export class ProductImage {
  @Prop({ required: true })
  url: string;

  @Prop()
  alt?: string;
}

export const ProductImageSchema = SchemaFactory.createForClass(ProductImage);

