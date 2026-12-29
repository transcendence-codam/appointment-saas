import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { StaffService } from './staff.service.js';
import { PublicStaffResponseDto } from './dto/staff-response.dto.js';

@ApiTags('public')
@Controller('public/:slug/services/:serviceId/staff')
export class StaffPublicController {
  constructor(private readonly staff: StaffService) {}

  // GET request for /public/:slug/services/:serviceId/staff
  @Get()
  @ApiOperation({ summary: 'List staff who perform a service (booking step 2)' })
  @ApiParam({ name: 'slug', description: 'Tenant slug', example: 'demo-salon' })
  @ApiOkResponse({ type: PublicStaffResponseDto, isArray: true })
  list(@Param('slug') slug: string, @Param('serviceId', ParseUUIDPipe) serviceId: string) {
    return this.staff.listPublicForService(slug, serviceId);
  }
}
