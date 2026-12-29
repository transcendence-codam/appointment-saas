import { Body, Controller, Param, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorCode } from '@appointment-saas/shared';
import { AppointmentService } from './appointment.service.js';
import { apiErrorSchema } from '../common/swagger.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { CreateAppointmentResponseDto } from './dto/create-appointment-response.dto.js';

@ApiTags()
@Controller()
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Post('public/:slug/bookings')
  @ApiOperation({ summary: 'Book an appointment as a client' })
  @ApiParam({ name: 'slug', description: 'Tenant slug', example: 'demo-salon' })
  @ApiBody({ type: CreateAppointmentDto })
  @ApiCreatedResponse({
    description: 'Appointment booked',
    type: CreateAppointmentResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Tenant or service not found',
    schema: apiErrorSchema(ErrorCode.TENANT_NOT_FOUND, ErrorCode.SERVICE_NOT_FOUND),
  })
  @ApiBadRequestResponse({
    description: 'Slot is not available',
    schema: apiErrorSchema(
      ErrorCode.VALIDATION_FAILED,
      ErrorCode.SERVICE_INACTIVE,
      ErrorCode.STAFF_NOT_ASSIGNED,
      ErrorCode.SLOT_UNAVAILABLE,
    ),
  })
  @ApiConflictResponse({
    description: 'Slot was booked by someone else at the same time',
    schema: apiErrorSchema(ErrorCode.SLOT_UNAVAILABLE),
  })
  async create(@Param('slug') slug: string, @Body() body: CreateAppointmentDto) {
    return await this.appointmentService.bookAppointment(slug, body);
  }
}
