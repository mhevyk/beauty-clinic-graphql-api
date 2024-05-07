import { Service } from "typedi";
import { DBService } from "../db.service";
import {
  addMinutes,
  differenceInMinutes,
  eachDayOfInterval,
  endOfDay,
  isBefore,
  isWeekend,
  isWithinInterval,
  set,
  startOfDay,
} from "date-fns";
import APIError from "../../errors/APIError";
import { GetTreatmentSessionAvailabilityArgs } from "../../schema/treatments/treatment-session/treatment-session.types";

const SESSION_INTERVAL_MIN = 30;

function withoutTimezone(dateArg: Date) {
  const date = new Date(dateArg);
  return new Date(date.getTime() + date.getTimezoneOffset() * 60000);
}

type getAvailableTreatmentSessionHoursArgs = {
  day: Date;
} & (
  | { employeeId: number; bookedSessions?: never }
  | { employeeId?: never; bookedSessions: any[] }
);

@Service()
export class TreatmentSessionService extends DBService {
  public async getAvailableTreatmentSessionHours({
    day,
    employeeId,
    bookedSessions,
  }: getAvailableTreatmentSessionHoursArgs) {
    console.log(day.toLocaleString(), day.getTimezoneOffset());
    const hours = this.getWorkingHours(day);

    if (hours.length === 0) {
      return [];
    }

    let skippedHoursCount = 0;
    const availableHours = [];

    for (const hour of hours) {
      if (skippedHoursCount !== 0) {
        skippedHoursCount--;
        continue;
      }

      const bookedTreatmentSessions =
        bookedSessions ??
        (await this.getBookedSessionsByEmployee({
          employeeId,
          startsAt: startOfDay(day),
          endsAt: endOfDay(day),
        }));

      const bookedSession = bookedTreatmentSessions.find(
        (sessionFromDb: any) => {
          return isWithinInterval(hour, {
            start: sessionFromDb.startsAt,
            end: sessionFromDb.endsAt,
          });
        }
      );

      if (bookedSession) {
        skippedHoursCount =
          differenceInMinutes(bookedSession.endsAt, bookedSession.startsAt) /
          SESSION_INTERVAL_MIN;
      } else {
        availableHours.push(hour);
      }
    }

    return availableHours;
  }

  public async getTreatmentSessionAvailability(
    args: GetTreatmentSessionAvailabilityArgs
  ) {
    const { startDate, endDate, employeeId } = args;

    if (isBefore(endDate, startDate)) {
      throw APIError.BadRequest("Start date should be before end date");
    }

    const dayRange = eachDayOfInterval({
      start: startDate,
      end: endDate,
    });

    const bookedTreatmentSessions = await this.db.treatmentSession.findMany({
      where: {
        AND: [
          { employeeId },
          { startsAt: { gte: startDate, lt: endDate } },
          { endsAt: { lte: endDate } },
        ],
      },
    });

    const sessionsAvailabilityPromises = dayRange.map(async (day) => {
      const availableHours = await this.getAvailableTreatmentSessionHours({
        day,
        bookedSessions: bookedTreatmentSessions,
      });

      return { day: day, hasSessions: availableHours.length !== 0 };
    });

    const result = await Promise.all(sessionsAvailabilityPromises);

    return result;
  }

  private async getBookedSessionsByEmployee({
    employeeId,
    startDate,
    endDate,
  }: any) {
    const employee = await this.db.employee.findUnique({
      where: { id: employeeId },
    });

    if (employee === null) {
      throw APIError.BadRequest("Employee was not found");
    }

    return await this.db.treatmentSession.findMany({
      where: {
        AND: [
          { employeeId: employee.id },
          { startsAt: { gte: startDate, lt: endDate } },
          { endsAt: { lte: endDate } },
        ],
      },
    });
  }

  private getWorkingHours(date: Date) {
    date = withoutTimezone(date);

    if (isWeekend(date)) {
      return [];
    }

    const baseReset = {
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    };

    const startTime = set(date, {
      ...baseReset,
      hours: 13,
    });

    const endTime = set(startTime, {
      ...baseReset,
      hours: 19,
    });

    const dates = [];
    const now = set(new Date(), {
      ...baseReset,
      hours: 0,
    });

    for (
      let currentTime = startTime;
      currentTime <= endTime;
      currentTime = addMinutes(currentTime, 30)
    ) {
      if (isBefore(currentTime, now)) {
        continue;
      }

      dates.push(currentTime);
    }

    return dates;
  }
}
