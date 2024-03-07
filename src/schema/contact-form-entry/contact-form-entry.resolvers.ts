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
    return await context.db.contactFormEntry.create({
      data: {
        username: args.name,
        email: args.email,
        message: args.message,
      },
    });
  }
}
