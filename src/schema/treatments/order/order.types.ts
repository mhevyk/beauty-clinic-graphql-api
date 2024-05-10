import { ArrayMinSize, IsDate, IsNotEmpty, IsOptional, IsPhoneNumber } from "class-validator";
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
export class OrderTreatmentSession {
  @IsNotEmpty()
  @Field(() => Int)
  treatmentId: number;

  @IsNotEmpty()
  @Field(() => Int)
  employeeId: number;

  @IsNotEmpty()
  @IsDate()
  @Field()
  startsAt: Date;
}

@InputType()
class CommonOrderInput {
  @IsNotEmpty()
  @ArrayMinSize(1)
  @Field(() => [OrderTreatmentSession])
  treatmentSessions: OrderTreatmentSession[];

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
  @IsPhoneNumber("US")
  phoneNumber: string;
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

  @Field(() => [TreatmentSession])
  orderedSessions: TreatmentSession[];

  @Field()
  createdAt: Date;

  @Field(() => Float)
  totalPrice: number;
}
