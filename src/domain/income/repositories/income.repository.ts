import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/infra/prisma/prisma.service";
import { ICreateIncome } from "../interfaces/income";
import { IncomeCategory } from "@prisma/client";

@Injectable()
export class IncomeRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: ICreateIncome) {
    await this.prisma.$transaction(async (tx) => {
      const { id: lastIncomeCreatedId } = await tx.income.create({
        data: {
          description: data.description,
          amount: data.amount,
          category: data.category as IncomeCategory,
          date: data.date,
          current: true,
          userId: data.userId,
        },
      });

      await tx.income.updateMany({
        where: {
          id: {
            not: lastIncomeCreatedId,
          },
        },
        data: {
          current: false,
        },
      });
    });
  }

  // async getIncomes() {
  //   return await this.prisma.income.findMany();
  // }

  //==

  // async getExpByMonth(month: number) {
  //   return await this.prisma.expense.findMany({
  //     where: {
  //       month: month,
  //     },
  //   });
  // }
}
