import {
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";

// Services
import { StorageService } from "./storage.service";

// Guards

// Types
import { AuthorizationHeader } from "src/types/common";
import {
  File as MulterFile,
  FileInterceptor,
  FilesInterceptor,
} from "@nest-lab/fastify-multer";
import { AuthenticatedGuard } from "../auth/guards/authenticated.guard";

@ApiTags("Storage Service")
@Controller("storage")
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @HttpCode(HttpStatus.OK)
  @HttpCode(HttpStatus.INTERNAL_SERVER_ERROR)
  @HttpCode(HttpStatus.UNAUTHORIZED)
  @ApiConsumes("multipart/form-data")
  @ApiOperation({
    summary: "Upload a file",
  })
  @ApiBody({
    required: true,
    schema: {
      type: "object",
      properties: {
        file: {
          type: "string",
          format: "binary",
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor("file"))
  @UseGuards(AuthenticatedGuard)
  @ApiBearerAuth(AuthorizationHeader.BEARER)
  @UsePipes(ValidationPipe)
  @Post("/file")
  uploadFile(
    @UploadedFile() file: MulterFile,
  ): ReturnType<typeof this.storageService.addFile> {
    return this.storageService.addFile(file);
  }

  @HttpCode(HttpStatus.OK)
  @HttpCode(HttpStatus.INTERNAL_SERVER_ERROR)
  @HttpCode(HttpStatus.UNAUTHORIZED)
  @ApiConsumes("multipart/form-data")
  @ApiOperation({
    summary: "Upload multiple files",
  })
  @ApiBody({
    required: true,
    schema: {
      type: "object",
      properties: {
        files: {
          type: "array",
          items: {
            type: "string",
            format: "binary",
          },
        },
      },
    },
  })
  @UseInterceptors(FilesInterceptor("files"))
  @UseGuards(AuthenticatedGuard)
  @ApiBearerAuth(AuthorizationHeader.BEARER)
  @UsePipes(ValidationPipe)
  @Post("/files")
  uploadMultipleFiles(
    @UploadedFiles() files: Array<MulterFile>,
  ): ReturnType<typeof this.storageService.addMultipleFiles> {
    return this.storageService.addMultipleFiles(files);
  }
}
