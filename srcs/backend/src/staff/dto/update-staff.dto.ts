import { ApiPropertyOptional } from '@nestjs/swagger';
import { trimToNull } from './create-staff.dto.js';
import { IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength, Min, ValidateIf } from 'class-validator';
import { Transform } from 'class-transformer';

const whenProvided = (_: unknown, value: unknown) => value !== undefined;

export class UpdateStaffDto {
    @ApiPropertyOptional({ example: 'John Doe', maxLength: 100})
    @ValidateIf(whenProvided)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim(): value))
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    displayName? : string;

    @ApiPropertyOptional({ maxLength: 100, nullable: true, type: String })
    @IsOptional()
    @Transform(trimToNull)
    @IsString()
    @MaxLength(100)
    jobTitle?: string | null;

    @ApiPropertyOptional({ maxLength: 1000, nullable: true, type: String })
    @IsOptional()
    @Transform(trimToNull)
    @IsString()
    @MaxLength(1000)
    bio?: string | null;

    @ApiPropertyOptional({ nullable: true, type: String })
    @IsOptional()
    @Transform(trimToNull)
    @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
    @MaxLength(2048)
    photoUrl?: string | null;

    @ApiPropertyOptional({ example: 0 })
    @ValidateIf(whenProvided)
    @IsInt()
    @Min(0)
    sortOrder?: number;
}
