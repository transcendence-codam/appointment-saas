import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDivisibleBy,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateIf,
  ValidationError,
} from 'class-validator';
import { whenProvided } from '../../common/validators/when-provided.js';
import { trim } from '../../common/transformers/trim.transformers.js';
import { MAX_DURATION_MIN, MAX_PRICE_CENTS, SLOT_STEP_MIN } from '../services.constants.js';

export class UpdateServiceDto {
  @ApiPropertyOptional({ example: 'Haircut', maxLength: 100 })
  @ValidateIf(whenProvided)
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    example: 30,
    description: `Minutes. Must be a multiple of ${SLOT_STEP_MIN}.`,
  })
  @ValidateIf(whenProvided)
  @IsInt()
  @Min(SLOT_STEP_MIN)
  @Max(MAX_DURATION_MIN)
  @IsDivisibleBy(SLOT_STEP_MIN)
  durationMin?: number;

  @ApiPropertyOptional({ example: 3500, description: 'Price is in integer cents (3500 = 35.00)' })
  @ValidateIf(whenProvided)
  @IsInt()
  @Min(0)
  @Max(MAX_PRICE_CENTS)
  priceCents?: number;

  @ApiPropertyOptional({ example: 0 })
  @ValidateIf(whenProvided)
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
