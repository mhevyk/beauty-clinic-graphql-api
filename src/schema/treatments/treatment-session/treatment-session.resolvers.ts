import { Args, Ctx, Query, Resolver } from "type-graphql";
import {
  AvailableSessionsHoursArgs,
  DateRange,
  TreatmentSession,
} from "./treatment-session.types";
import {
  addDays,
  isBefore,
  isWeekend,
  set,
  startOfDay,
  startOfToday,
} from "date-fns";
import { ServerContext } from "../../../types/types";

@Resolver(TreatmentSession)
export class TreatmentSessionResolver {
  @Query(() => [DateRange])
  public async bookedSessionHours(
    @Args() args: AvailableSessionsHoursArgs,
    @Ctx() context: ServerContext
  ) {
    const isBeforeToday = isBefore(args.date, startOfToday());
    if (isBeforeToday || isWeekend(args.date)) {
      return [];
    }

    const formattedSessionDate = set(args.date, {
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });

    const treatmentSessions = await context.db.treatmentSession.findMany({
      where: {
        AND: [
          {
            sessionStartDatetime: {
              gte: startOfDay(formattedSessionDate),
              lt: startOfDay(addDays(formattedSessionDate, 1)),
            },
          },
          {
            sessionEndDatetime: {
              gte: startOfDay(formattedSessionDate),
              lt: startOfDay(addDays(formattedSessionDate, 1)),
            },
          },
        ],
      },
      select: {
        sessionStartDatetime: true,
        sessionEndDatetime: true,
      },
    });

    return treatmentSessions.map((session) => ({
      start: session.sessionStartDatetime,
      end: session.sessionEndDatetime,
    }));
  }
}
