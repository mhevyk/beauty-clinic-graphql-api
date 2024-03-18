import { Arg, Ctx, Mutation, Resolver } from "type-graphql";
import { ServerContext } from "../../types/types";
import {
  ContactFormEntry,
  CreateContactFormEntryInput,
} from "./contact-form-entry.types";
import { UserService } from "../users/user/user.service";

@Resolver()
export class ContactFormEntryResolver {
  @Mutation(() => ContactFormEntry, {
    description: "Create request to contact from user via contact form",
  })
  public async createContactFormEntry(
    @Arg("input") input: CreateContactFormEntryInput,
    @Ctx() context: ServerContext
  ) {
    const user = await UserService.findGuestUserOrCreate(
      input.email,
      input.name,
      context
    );

    return await context.db.contactFormEntry.create({
      data: {
        user: { connect: { id: user.id } },
        message: input.message,
      },
      include: { user: true },
    });
  }
}
