import { Controller } from '@nestjs/common';
import { PropertySpaceService } from './property-space.service';

@Controller('property-space')
export class PropertySpaceController {
  constructor(private readonly propertySpaceService: PropertySpaceService) {}
}
