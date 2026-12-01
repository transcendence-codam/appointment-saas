import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDefined, IsObject, IsRFC3339, IsUUID, ValidateNested } from 'class-validator';
import type { CreateAppointmentInput } from '@appointment-saas/shared';
import { ClientDto } from '../../client/dto/client.dto.js';

export class CreateAppointmentDto implements CreateAppointmentInput {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  serviceId!: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  staffId!: string;

  @ApiProperty({ format: 'date-time', example: '2026-12-01T10:00:00Z' })
  @IsRFC3339()
  startsAt!: string;

  @ApiProperty({ type: ClientDto })
  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => ClientDto)
  client!: ClientDto;
}
