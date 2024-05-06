import { Service } from "typedi";
import { DBService } from "../db.service";
import {
  differenceInMinutes,
  eachDayOfInterval,
  eachHourOfInterval,
  endOfDay,
  getHours,
  isBefore,
  isToday,
  isWeekend,
  isWithinInterval,
  set,
  setHours,
  startOfDay,
} from "date-fns";
import APIError from "../../errors/APIError";
import { GetTreatmentSessionAvailabilityArgs } from "../../schema/treatments/treatment-session/treatment-session.types";

const SESSION_INTERVAL_MIN = 30;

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

      return availableHours.length !== 0;
    });

    return await Promise.all(sessionsAvailabilityPromises);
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
    if (isWeekend(date)) {
      return [];
    }

    const currentHour = getHours(new Date());
    const endHour = 16;

    if (isToday(date) && currentHour >= endHour) {
      return [];
    }

    const startHour = isToday(date) ? Math.max(currentHour + 1, 10) : 10;

    if (isToday(date) && startHour > endHour) {
      return [];
    }

    const startDate = setHours(date, startHour);

    const endDate = set(date, {
      hours: endHour,
      minutes: 30,
    });

    const sessionsRange = eachHourOfInterval(
      {
        start: startDate,
        end: endDate,
      },
      { step: 0.5 }
    );

    return sessionsRange;
  }
}
