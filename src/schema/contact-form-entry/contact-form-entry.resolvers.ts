import { Arg, Ctx, Mutation, Resolver } from "type-graphql";
import { ServerContext } from "../../types/types";
import {
  ContactFormEntry,
  CreateContactFormEntryInput,
} from "./contact-form-entry.types";

@Resolver()
export class ContactFormEntryResolver {
  @Mutation(() => ContactFormEntry, {
    description: "Create request to contact from user via contact form",
  })
  public async createContactFormEntry(
    @Arg("input") input: CreateContactFormEntryInput,
    @Ctx() context: ServerContext
  ) {
    let user = await context.db.user.findFirst({
      where: { OR: [{ email: input.email }, { username: input.name }] },
    });

    if (user === null) {
      user = await context.db.user.create({
        data: {
          username: input.name,
          email: input.email,
          role: "GUEST",
        },
      });
    }

    return await context.db.contactFormEntry.create({
      data: {
        user: { connect: { id: user.id } },
        message: input.message,
      },
      include: { user: true },
    });
  }
}
