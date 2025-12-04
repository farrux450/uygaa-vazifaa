import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './entities/product.entity';
import { ProductImage } from './entities/product-image.entity';
import { ProductVariant } from './entities/product-variant.entity';
import { ProductSpec } from './entities/product-spec.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
    @InjectModel(ProductImage.name) private imageModel: Model<ProductImage>,
    @InjectModel(ProductVariant.name) private variantModel: Model<ProductVariant>,
    @InjectModel(ProductSpec.name) private specModel: Model<ProductSpec>
  ) {}

  async create(dto: CreateProductDto) {
    const product = new this.productModel(dto);
    return product.save();
  }

  findAll() {
    return this.productModel
      .find()
      .populate('images')
      .populate('variants')
      .populate('specs');
  }

  async findOne(id: string) {
    const product = await this.productModel
      .findById(id)
      .populate('images')
      .populate('variants')
      .populate('specs');

    if (!product) throw new NotFoundException("Product not found");

    return product;
  }

  update(id: string, dto: UpdateProductDto) {
    return this.productModel.findByIdAndUpdate(id, dto, { new: true });
  }

  remove(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }

  async addImage(productId: string, url: string, alt?: string) {
    const img = await new this.imageModel({ url, alt }).save();

    return this.productModel.findByIdAndUpdate(
      productId,
      { $push: { images: img._id } },
      { new: true }
    );
  }

  async addVariant(productId: string, dto: any) {
    const variant = await new this.variantModel(dto).save();

    return this.productModel.findByIdAndUpdate(
      productId,
      { $push: { variants: variant._id } },
      { new: true }
    );
  }

  async addSpecs(productId: string, dto: any) {
    const specs = await new this.specModel(dto).save();

    return this.productModel.findByIdAndUpdate(
      productId,
      { specs: specs._id },
      { new: true }
    );
  }
}
