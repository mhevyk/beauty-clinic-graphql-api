import { Inject, Service } from "typedi";
import { DBService } from "../db.service";
import {
  addDays,
  addMinutes,
  isBefore,
  isWeekend,
  set,
  startOfDay,
  startOfToday,
} from "date-fns";
import {
  CreateTreatmentSessionInput,
  UpdateTreatmentSessionDatetimeInput,
} from "../../schema/treatments/treatment-session/treatment-session.types";
import { EmployeeService } from "./employee.service";
import APIError from "../../errors/APIError";

@Service()
export class TreatmentSessionService extends DBService {
  constructor(@Inject() private readonly employeeService: EmployeeService) {
    super();
  }

  public async getAll() {
    return await this.db.treatmentSession.findMany({
      include: {
        employee: true,
        treatment: true,
      },
    });
  }

  public async getAllAvailable() {
    return await this.db.treatmentSession.findMany({
      where: {
        AND: [{ sessionStartDatetime: null }, { sessionStartDatetime: null }],
      },
      include: {
        employee: true,
        treatment: true,
      },
    });
  }

  public async create(args: CreateTreatmentSessionInput) {
    const employee = await this.employeeService.getById(args.employeeId);

    if (!employee.available) {
      throw APIError.BadRequest(
        `Sorry, but employee ${employee.name} (id: ${employee.id}) is currently working not and cannot be assigned to this session`
      );
    }

    return await this.db.$transaction(async (tx) => {
      const updateAvailabilityByIdWithTransaction =
        this.employeeService.updateAvailabilityById.bind({ db: tx });
      await updateAvailabilityByIdWithTransaction(employee.id, false);

      return await tx.treatmentSession.create({
        data: {
          employee: { connect: { id: args.employeeId } },
          treatment: { connect: { id: args.treatmentId } },
        },
      });
    });
  }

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

  public async getById(id: number) {
    const treatmentSession = await this.db.treatmentSession.findUnique({
      where: { id },
      include: { treatment: true },
    });

    if (treatmentSession === null) {
      throw APIError.NotFound(`Treatment session with id ${id} was not found`);
    }

    return treatmentSession;
  }

  public async updateDatetimeById(args: UpdateTreatmentSessionDatetimeInput) {
    const datetime = await this.validateDatetime(args.sessionStartDatetime);

    const treatmentSession = await this.getById(args.treatmentSessionId);

    return this.db.treatmentSession.update({
      where: { id: treatmentSession.id },
      data: {
        sessionStartDatetime: datetime,
        sessionEndDatetime: addMinutes(
          datetime,
          treatmentSession.treatment.duration
        ),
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

  public async checkAvailableById(id: number) {
    const treatmentSession = await this.getById(id);
    return (
      treatmentSession.sessionStartDatetime === null &&
      treatmentSession.sessionEndDatetime === null
    );
  }

  public async validateDatetime(datetime: Date) {
    if (datetime.toString() === "Invalid Date") {
      throw APIError.BadRequest("Invalid date passed");
    }

    const formattedSessionDatetime = set(datetime, {
      seconds: 0,
      milliseconds: 0,
    });

    if (isBefore(formattedSessionDatetime, startOfToday())) {
      throw APIError.BadRequest(
        "Session date is in the past. Try to pass future date instead"
      );
    }

    if (isWeekend(formattedSessionDatetime)) {
      throw APIError.BadRequest("Session cannot be created at weekend");
    }

    return formattedSessionDatetime;
  }
}
