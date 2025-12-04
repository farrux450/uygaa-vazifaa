import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class ProductSpec {
  
  @Prop()
  cpu: string;

  @Prop()
  battery: string;

  @Prop()
  camera: string;

  @Prop()
  display: string;

  @Prop()
  size: string;

  @Prop()
  weight: string;
}

export const ProductSpecSchema = SchemaFactory.createForClass(ProductSpec);
