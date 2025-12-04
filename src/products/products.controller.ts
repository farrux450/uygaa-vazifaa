import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {

  constructor(private service: ProductsService) {}

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.service.create(dto);
  }

  @Get()
  all() {
    return this.service.findAll();
  }

  @Get(':id')
  one(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Post(':id/add-image')
  addImage(@Param('id') id: string, @Body() body: any) {
    return this.service.addImage(id, body.url, body.alt);
  }

  @Post(':id/add-variant')
  addVariant(@Param('id') id: string, @Body() dto: any) {
    return this.service.addVariant(id, dto);
  }

  @Post(':id/add-specs')
  addSpecs(@Param('id') id: string, @Body() dto: any) {
    return this.service.addSpecs(id, dto);
  }
}
