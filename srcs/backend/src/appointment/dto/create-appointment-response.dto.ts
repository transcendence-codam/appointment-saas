import { ApiProperty } from '@nestjs/swagger';
import type { CreateAppointmentResponse } from '@appointment-saas/shared';

export class CreateAppointmentResponseDto implements CreateAppointmentResponse {
  @ApiProperty({ format: 'uuid' }) appointmentId!: string;
  @ApiProperty({ example: 'A1B2C3D4' }) reference!: string;
  @ApiProperty({ format: 'date-time' }) startsAt!: string;
  @ApiProperty({ format: 'date-time' }) endsAt!: string;
}
