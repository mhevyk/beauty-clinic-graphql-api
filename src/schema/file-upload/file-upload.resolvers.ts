import { FileUpload, Upload } from "graphql-upload-ts";
import { Arg, Mutation, Resolver, Authorized } from "type-graphql";
import { ROLES } from "../../constants";
import { Service } from "typedi";
import { FileService } from "../../services/file.service";

// TODO: validate: false is not the best solution, fix it if possible, because it is less safer
@Service()
@Resolver()
export class FileUploadResolver {
  constructor(private readonly fileService: FileService) {}

  @Authorized([ROLES.ADMIN])
  @Mutation(() => String)
  async uploadImage(
    @Arg("image", () => Upload, { validate: false })
    upload: Promise<FileUpload>
  ) {
    return await this.fileService.uploadImage(upload);
  }
}
