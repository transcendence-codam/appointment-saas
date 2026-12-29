import { Controller, Get, Param } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service.js';
import { PublicServiceResponseDto } from './dto/service-response.dto.js';

// No auth: used by clients on the public booking page
@ApiTags('public')
@Controller('public/:slug/services')
export class ServicesPublicController {
  constructor(private readonly services: ServicesService) {}

  // GET request for /public/:slug/services
  @Get()
  @ApiOperation({ summary: 'List bookable services of a business (booking step 1)' })
  @ApiParam({ name: 'slug', description: 'Tenant slug', example: 'demo-salon' })
  @ApiOkResponse({ type: PublicServiceResponseDto, isArray: true })
  list(@Param('slug') slug: string) {
    return this.services.listPublic(slug);
  }
}
