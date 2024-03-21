import {
  IsDate,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
} from "class-validator";
import { Field, ObjectType, Int, InputType, ID, Float } from "type-graphql";
import { User } from "../../users/user/user.types";
import { TreatmentSession } from "../treatment-session/treatment-session.types";
import { OrderStatus } from "@prisma/client";

@ObjectType()
export class CreateOrderResponse {
  @Field()
  id: number;
}

@InputType()
export class CreateTreatmentSessionInput {
  @Field()
  treatmentId: number;

  @Field()
  @IsDate()
  treatmentSessionDatetime: Date;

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

  @Field(() => Int)
  quantity: number;
}

@ObjectType()
export class Order {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  status: OrderStatus;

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
