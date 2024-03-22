import { Arg, Mutation, Resolver } from "type-graphql";
import {
  ContactFormEntry,
  CreateContactFormEntryInput,
} from "./contact-form-entry.types";
import { Inject, Service } from "typedi";
import { ContactFormEntryService } from "../../../services/users/contact-form-entry.service";

@Service()
@Resolver()
export class ContactFormEntryResolver {
  constructor(
    @Inject() private readonly contactFormEntryService: ContactFormEntryService
  ) {}

  @Mutation(() => ContactFormEntry, {
    description: "Create request to contact from user via contact form",
  })
  public async createContactFormEntry(
    @Arg("input") input: CreateContactFormEntryInput
  ) {
    return this.contactFormEntryService.create(input);
  }
}
