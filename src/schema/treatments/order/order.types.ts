import { IsNotEmpty, IsOptional, IsPhoneNumber } from "class-validator";
import { Field, ObjectType, Int, InputType, ID, Float } from "type-graphql";
import { User } from "../../users/user/user.types";
import { Treatment } from "../treatment/treatment.types";
import { TreatmentSession } from "../treatment-session/treatment-session.types";

@InputType()
class CreateTreatmentSessionInput {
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
class CommonOrderInput {
  @IsNotEmpty()
  @Field(() => [CreateTreatmentSessionInput])
  treatmentSessions: CreateTreatmentSessionInput[];

  @IsOptional()
  @Field({ nullable: true })
  message?: string;
}

@InputType()
export class CreateOrderByAuthorizedUserInput extends CommonOrderInput {}

@InputType()
export class CreateOrderByGuestUserInput extends CommonOrderInput {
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
