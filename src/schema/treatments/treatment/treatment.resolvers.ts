import { Arg, Args, Authorized, Int, Mutation, Query, Resolver } from "type-graphql";
import {
  CreateTreatmentInput,
  GetTreatmentsArgs,
  Treatment,
} from "./treatment.types";
import { ROLES } from "../../../constants";
import { Inject, Service } from "typedi";
import { TreatmentService } from "../../../services/treatments/treatment.service";

@Service()
@Resolver(Treatment)
export class TreatmentResolver {
  constructor(@Inject() private readonly treatmentService: TreatmentService) {}

  @Query(() => [Treatment])
  public async treatments(@Args() args: GetTreatmentsArgs) {
    return await this.treatmentService.getAll(args.limit);
  }

  @Query(() => Treatment)
  public async treatment(@Arg("id", () => Int) id: number) {
    return await this.treatmentService.getById(id);
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Treatment)
  public async createTreatment(@Arg("input") input: CreateTreatmentInput) {
    return await this.treatmentService.create(input);
  }
}
