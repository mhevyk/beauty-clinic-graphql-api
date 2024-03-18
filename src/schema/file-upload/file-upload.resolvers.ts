import { put } from "@vercel/blob";
import { FileUpload, Upload } from "graphql-upload-ts";
import { Arg, Mutation, Resolver, Authorized } from "type-graphql";
import APIError from "../../errors/APIError";
import { ROLES } from "../../constants";

// TODO: validate: false is not the best solution, fix it if possible, because it is less safer
@Resolver()
export class FileUploadResolver {
  @Authorized([ROLES.ADMIN])
  @Mutation(() => String)
  async uploadImage(
    @Arg("image", () => Upload, { validate: false })
    upload: Promise<FileUpload>
  ) {
    const { filename, mimetype, createReadStream } = await upload;

    if (!mimetype.startsWith("image/")) {
      throw APIError.BadRequest("Only image files are allowed.");
    }

    const stream = createReadStream();

    const { url } = await put(filename, stream, {
      access: "public",
      contentType: mimetype,
      token: process.env.BLOB_READ_WRITE_TOKEN!,
    });

    return url;
  }
}
