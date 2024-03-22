import { Arg, Authorized, Mutation, Query, Resolver } from "type-graphql";
import { CreateTreatmentInput, Treatment } from "./treatment.types";
import { ROLES } from "../../../constants";
import { Inject, Service } from "typedi";
import { TreatmentService } from "../../../services/treatments/treatment.service";

@Service()
@Resolver(Treatment)
export class TreatmentResolver {
  constructor(@Inject() private readonly treatmentService: TreatmentService) {}

  @Query(() => [Treatment])
  public async treatments() {
    return await this.treatmentService.getAll();
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Treatment)
  public async createTreatment(@Arg("input") input: CreateTreatmentInput) {
    return await this.treatmentService.create(input);
  }
}
