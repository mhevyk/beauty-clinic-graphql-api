import { IsNotEmpty, IsOptional, IsPhoneNumber } from "class-validator";
import {
  Field,
  ArgsType,
  ObjectType,
  Int,
  InputType,
  ID,
  Float,
} from "type-graphql";
import { User } from "../../users/user/user.types";
import { Treatment } from "../treatment/treatment.types";
import { TreatmentSession } from "../treatment-session/treatment-session.types";

@ObjectType()
class OrderedTreatmentSession {
  @Field(() => ID)
  id: number;

  @Field(() => TreatmentSession)
  treatmentSession: TreatmentSession;

  @Field(() => Treatment)
  treatment: Treatment;

  @Field(() => Int)
  quantity: number;
}

@ObjectType()
export class Order {
  @Field(() => Int)
  id: number;

  @Field(() => User)
  user: User;

  @Field({ nullable: true })
  message?: string;

  @Field(() => [OrderedTreatmentSession])
  orderedSessions: OrderedTreatmentSession[];

  @Field()
  createdAt: Date;

  @Field(() => Float)
  totalPrice: number;
}

@InputType()
class OrderedTreatmentSessionInput {
  @Field(() => Int)
  treatmentSessionId: number;

  @Field()
  treatmentSessionTime: string;

  @Field()
  treatmentId: number;

  @Field()
  treatmentSessionDate: Date;

  @Field(() => Int)
  employeeId: number;

  @Field(() => Int)
  quantity: number;
}

@InputType()
class BaseCreateOrderArgs {
  @IsNotEmpty()
  @Field(() => [OrderedTreatmentSessionInput])
  treatmentSessions: OrderedTreatmentSessionInput[];

  @IsOptional()
  @Field({ nullable: true })
  message?: string;
}

@InputType()
export class AuthorizedCreateOrderArgs extends BaseCreateOrderArgs {}

@ArgsType()
export class NonAuthorizedCreateOrderArgs extends BaseCreateOrderArgs {
  @IsNotEmpty()
  @Field()
  name: string;

  @IsNotEmpty()
  @Field()
  email: string;

  @IsNotEmpty()
  @Field()
  @IsPhoneNumber()
  phoneNumber: string;
}
