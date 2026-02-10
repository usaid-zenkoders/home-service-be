import { Controller } from "@nestjs/common";
import { AdminService } from "./admin.service";
import { ApiTags } from "@nestjs/swagger";

@Controller("admin")
@ApiTags("Admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}
}
