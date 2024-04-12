import { Service } from "typedi";
import { UserRole } from ".prisma/client";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";

type CreateUserArgs = {
  email: string;
  username: string;
  phoneNumber?: string;
  role: UserRole;
  password?: string;
};

type FindByUsernameAndEmail = {
  username: string;
  email: string;
};

type UpdateByIdPayload = Partial<CreateUserArgs>;

@Service()
export class UserService extends DBService {
  public async getAll() {
    return this.db.user.findMany();
  }

  public async getById(id: number) {
    return await this.db.user.findUnique({ where: { id } });
  }

  public async revokeRefreshTokensForUserById(id: number) {
    await this.db.user.update({
      where: { id },
      data: { tokenVersion: { increment: 1 } },
    });

    return true;
  }

  public async getByUsernameOrEmailSeparateFields(
    args: FindByUsernameAndEmail
  ) {
    return await this.db.user.findFirst({
      where: {
        OR: [{ email: args.email }, { username: args.username }],
      },
    });
  }

  public async getByUsernameOrEmailSingleField(usernameOrEmail: string) {
    const emailRegex = /^\S+@\S+\.\S+$/;
    const searchCondition = emailRegex.test(usernameOrEmail)
      ? "email"
      : "username";

    return await this.db.user.findFirst({
      where: { [searchCondition]: usernameOrEmail },
    });
  }

  public async findGuestOrCreate(
    args: Omit<CreateUserArgs, "password" | "role">
  ) {
    const existingUser = await this.getByUsernameOrEmailSeparateFields({
      email: args.email,
      username: args.username,
    });

    if (existingUser === null) {
      return await this.create({
        username: args.username,
        email: args.email,
        phoneNumber: args.phoneNumber,
        role: "GUEST",
      });
    }

    return existingUser;
  }

  public async create(args: CreateUserArgs) {
    return this.db.user.create({
      data: {
        email: args.email,
        username: args.username,
        role: args.role,
        password: args.password,
        phoneNumber: args.phoneNumber,
      },
    });
  }

  public async updateById(id: number, payload: UpdateByIdPayload) {
    return await this.db.user.update({
      where: { id },
      data: payload,
    });
  }

  public async updatePassword(userId: number, hashedPassword: string) {
    await this.db.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  }
}
