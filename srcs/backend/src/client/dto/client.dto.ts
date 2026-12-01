import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import type { ClientInput } from '@appointment-saas/shared';
import { trim, trimToNull } from '../../common/transformers/trim.transformers.js';

export class ClientDto implements ClientInput {
  @ApiProperty({ example: 'Jane Doe', minLength: 1, maxLength: 255 })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name!: string;

  @ApiProperty({ example: 'jane@example.com', format: 'email', maxLength: 255 })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsString()
  @IsEmail()
  @MaxLength(255)
  email!: string;

  @ApiPropertyOptional({ example: '+31612345678', maxLength: 50 })
  @IsOptional()
  @Transform(trimToNull)
  @IsString()
  @MaxLength(50)
  phone?: string;
}
