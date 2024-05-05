import { Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";

type CreateTreatmentArgs = {
  name: string;
  duration: number;
  imageUrl?: string;
  pricePerUnit: number;
};

@Service()
export class TreatmentService extends DBService {
  public async getAll(limit?: number) {
    return await this.db.treatment.findMany({ take: limit });
  }

  public async getById(id: number) {
    const treatment = await this.db.treatment.findUnique({ where: { id } });

    if (treatment === null) {
      throw APIError.NotFound(`Treatment with id ${id} was not found`);
    }

    return treatment;
  }

  public async getManyById(ids: number[]) {
    return await this.db.treatment.findMany({ where: { id: { in: ids } } });
  }

  public async create(args: CreateTreatmentArgs) {
    return await this.db.treatment.create({
      data: {
        name: args.name,
        duration: args.duration,
        imageUrl: args.imageUrl,
        pricePerUnit: args.pricePerUnit,
      },
    });
  }
}
