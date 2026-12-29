import { ApiProperty, PickType } from '@nestjs/swagger';
import type { PublicStaff } from '@appointment-saas/shared';

export class StaffResponseDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() displayName!: string;
  @ApiProperty({ nullable: true, type: String }) jobTitle!: string | null;
  @ApiProperty({ nullable: true, type: String }) bio!: string | null;
  @ApiProperty({ nullable: true, type: String }) photoUrl!: string | null;
  @ApiProperty() sortOrder!: number;
  @ApiProperty() isActive!: boolean;
  @ApiProperty() createdAt!: Date;
}

export class PublicStaffResponseDto
  extends PickType(StaffResponseDto, ['id', 'displayName', 'jobTitle', 'photoUrl'] as const)
  implements PublicStaff {}
