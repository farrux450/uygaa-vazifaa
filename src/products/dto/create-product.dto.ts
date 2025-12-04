export class CreateProductDto {
  title: string;
  brand: string;
  category: string;
  description?: string;
  basePrice: number;
}
