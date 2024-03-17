import { Args, Ctx, Mutation, Resolver } from "type-graphql";
import { ServerContext } from "../../types/types";
import {
  ContactFormEntry,
  CreateContactFormEntryArgs,
} from "./contact-form-entry.types";

@Resolver()
export class ContactFormEntryResolver {
  @Mutation(() => ContactFormEntry, {
    description: "Create request to contact from user via contact form",
  })
  public async createContactFormEntry(
    @Args() args: CreateContactFormEntryArgs,
    @Ctx() context: ServerContext
  ) {
    let user = await context.db.user.findFirst({
      where: { OR: [{ email: args.email }, { username: args.name }] },
    });

    if (user === null) {
      user = await context.db.user.create({
        data: {
          username: args.name,
          email: args.email,
          role: "GUEST",
        },
      });
    }

    return await context.db.contactFormEntry.create({
      data: {
        user: { connect: { id: user.id } },
        message: args.message,
      },
      include: { user: true },
    });
  }
}
