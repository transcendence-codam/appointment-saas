import { ApiProperty, PickType } from '@nestjs/swagger';

export class ServiceResponseDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() durationMin!: number;
  @ApiProperty({ description: 'Integer cents' }) priceCents!: number;
  @ApiProperty() sortOrder!: number;
  @ApiProperty() isActive!: boolean;
  @ApiProperty() createdAt!: Date;
}

export class PublicServiceResponseDto extends PickType(ServiceResponseDto, [
  'id',
  'name',
  'durationMin',
  'priceCents',
] as const) {}
