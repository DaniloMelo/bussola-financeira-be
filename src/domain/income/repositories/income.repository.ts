import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/infra/prisma/prisma.service";

@Injectable()
export class IncomeRepository {
  constructor(private readonly prisma: PrismaService) {}

  async testRepo() {
    await this.prisma.income.create({
      data: {
        amount: 1,
        description: "teste",
        recurring: true,
        type: "FIXED",
        date: new Date(),
      },
    });
  }
}
