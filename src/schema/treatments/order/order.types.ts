import { IsNotEmpty, IsOptional } from "class-validator";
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
  treatment_session: TreatmentSession;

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
  ordered_sessions: OrderedTreatmentSession[];

  @Field()
  created_at: Date;

  @Field(() => Float)
  total_price: number;
}

@InputType()
class OrderedTreatmentSessionInput {
  @Field(() => Int)
  treatment_session_id: number;

  @Field()
  treatment_session_time: string;

  @Field()
  treatment_id: number;

  @Field()
  treatment_session_date: Date;

  @Field(() => Int)
  employee_id: number;

  @Field(() => Int)
  quantity: number;
}

@InputType()
class BaseCreateOrderArgs {
  @IsNotEmpty()
  @Field(() => [OrderedTreatmentSessionInput])
  treatment_sessions: OrderedTreatmentSessionInput[];

  @IsOptional()
  @Field({ nullable: true })
  message?: string;
}

@InputType()
export class AuthorizedCreateOrderArgs extends BaseCreateOrderArgs {
  @IsNotEmpty()
  @Field(() => Int)
  user_id: number;
}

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
  phone_number: string;
}
