import { Service } from "typedi";
import { DBService } from "../db.service";
import {
  addDays,
  isBefore,
  isWeekend,
  set,
  startOfDay,
  startOfToday,
} from "date-fns";

@Service()
export class TreatmentSessionService extends DBService {
  public async findByTimeRange(datetime: Date) {
    return await this.db.treatmentSession.findFirst({
      where: {
        AND: [
          { sessionStartDatetime: { lte: datetime } },
          { sessionEndDatetime: { gt: datetime } },
        ],
      },
    });
  }

  public async getBookedSessionHours(date: Date) {
    const isBeforeToday = isBefore(date, startOfToday());
    if (isBeforeToday || isWeekend(date)) {
      return [];
    }

    const treatmentSessions = await this.findByDate(date);

    return treatmentSessions.map((session) => ({
      start: session.sessionStartDatetime,
      end: session.sessionEndDatetime,
    }));
  }

  private async findByDate(datetime: Date) {
    const date = set(datetime, {
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });

    return await this.db.treatmentSession.findMany({
      where: {
        AND: [
          {
            sessionStartDatetime: {
              gte: startOfDay(date),
              lt: startOfDay(addDays(date, 1)),
            },
          },
          {
            sessionEndDatetime: {
              gte: startOfDay(date),
              lt: startOfDay(addDays(date, 1)),
            },
          },
        ],
      },
    });
  }
}
