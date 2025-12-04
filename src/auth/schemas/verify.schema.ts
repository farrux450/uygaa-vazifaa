import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Verify {
  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  code: string;

  @Prop({ default: false })
  isUsed: boolean;
}

export const VerifySchema = SchemaFactory.createForClass(Verify);

