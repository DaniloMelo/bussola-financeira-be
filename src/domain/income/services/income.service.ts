import { Injectable } from "@nestjs/common";
import { IncomeRepository } from "../repositories/income.repository";
import { ICreateIncome } from "../interfaces/income";
import { Money } from "src/common/utils/money";

@Injectable()
export class IncomeService {
  constructor(private readonly incomeRepository: IncomeRepository) {}

  async create(data: ICreateIncome) {
    const cents = Money.toCents(data.amount);

    await this.incomeRepository.create({
      ...data,
      amount: cents,
    });

    return {
      message: "Nova renda adicionada com sucesso",
    };
  }

  // async getIncomes() {
  //   return await this.incomeRepository.getIncomes();
  // }

  // async getExpByMonth(month: number) {
  //   return await this.incomeRepository.getExpByMonth(month);
  // }
}
