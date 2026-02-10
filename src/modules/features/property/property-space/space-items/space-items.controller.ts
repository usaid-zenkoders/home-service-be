import { Controller } from '@nestjs/common';
import { SpaceItemsService } from './space-items.service';

@Controller('space-items')
export class SpaceItemsController {
  constructor(private readonly spaceItemsService: SpaceItemsService) {}
}
