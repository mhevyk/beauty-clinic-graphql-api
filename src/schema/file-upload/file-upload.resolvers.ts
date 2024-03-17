import { put } from "@vercel/blob";
import { FileUpload, Upload } from "graphql-upload-ts";
import {
  Arg,
  Mutation,
  Resolver,
  ObjectType,
  Field,
  Authorized,
} from "type-graphql";
import APIError from "../../errors/APIError";
import { ROLES } from "../../constants";

@ObjectType()
class UploadResponse {
  @Field()
  url: string;
}

// TODO: validate: false is not the best solution, fix it if possible, because it is less safer
@Resolver()
export class FileUploadResolver {
  @Authorized([ROLES.ADMIN])
  @Mutation(() => UploadResponse)
  async uploadImage(
    @Arg("image", () => Upload, { validate: false })
    upload: Promise<FileUpload>
  ): Promise<UploadResponse> {
    const resolvedUpload = await upload;

    const { filename, mimetype, createReadStream } = resolvedUpload;

    if (!mimetype.startsWith("image/")) {
      throw APIError.BadRequest("Only image files are allowed.");
    }

    const stream = createReadStream();

    const { url } = await put(filename, stream, {
      access: "public",
      contentType: mimetype,
      token: process.env.BLOB_READ_WRITE_TOKEN!,
    });

    return { url };
  }
}
