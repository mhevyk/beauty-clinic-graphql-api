import { Service } from "typedi";
import { DBService } from "./db.service";
import APIError from "../errors/APIError";
import { put } from "@vercel/blob";
import { FileUpload } from "graphql-upload-ts";

@Service()
export class FileService extends DBService {
  public async uploadImage(upload: Promise<FileUpload>) {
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
