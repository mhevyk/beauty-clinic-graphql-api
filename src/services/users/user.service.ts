import { Service } from "typedi";
import { UserRole } from ".prisma/client";
import { DBService } from "../db.service";

type CreateUser = {
  email: string;
  username: string;
  role: UserRole;
  password?: string;
};

type FindByUsernameAndEmail = {
  username: string;
  email: string;
};

type UpdateByIdPayload = Partial<CreateUser>;

@Service()
export class UserService extends DBService {
  public async getAll() {
    return this.db.user.findMany();
  }

  public async getById(id: number) {
    return await this.db.user.findUnique({ where: { id } });
  }

  public async getByEmail(email: string) {
    return await this.db.user.findFirst({ where: { email } });
  }

  public async getByUsernameAndEmail(args: FindByUsernameAndEmail) {
    return await this.db.user.findUnique({
      where: {
        email_username: {
          email: args.email,
          username: args.username,
        },
      },
    });
  }

  public async getByUsernameOrEmail(usernameOrEmail: string) {
    const emailRegex = /^\S+@\S+\.\S+$/;
    const searchCondition = emailRegex.test(usernameOrEmail)
      ? "email"
      : "username";

    return await this.db.user.findFirst({
      where: { [searchCondition]: usernameOrEmail },
    });
  }

  public async findGuestOrCreate(email: string, username: string) {
    const existingUser = await this.getByUsernameAndEmail({ email, username });

    if (existingUser === null) {
      return await this.create({
        username,
        email,
        role: "GUEST",
      });
    }

    return existingUser;
  }

  public async create(args: CreateUser) {
    return this.db.user.create({
      data: {
        email: args.username,
        username: args.username,
        role: args.role,
        password: args.password,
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
