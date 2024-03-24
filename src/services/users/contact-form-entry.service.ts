import { Service } from "typedi";
import { DBService } from "../db.service";
import { UserService } from "./user.service";

type CreateContactFormEntryArgs = {
  name: string;
  email: string;
  message: string;
};

@Service()
export class ContactFormEntryService extends DBService {
  constructor(private readonly userService: UserService) {
    super();
  }

  public async create(args: CreateContactFormEntryArgs) {
    const user = await this.userService.findGuestOrCreate({
      email: args.email,
      username: args.name,
    });

    return await this.db.contactFormEntry.create({
      data: {
        user: { connect: { id: user.id } },
        message: args.message,
      },
      include: { user: true },
    });
  }
}
