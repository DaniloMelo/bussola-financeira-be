import { Injectable } from "@nestjs/common";
import { IncomeRepository } from "../repositories/income.repository";

@Injectable()
export class IncomeService {
  constructor(private readonly incomeRepository: IncomeRepository) {}

  async test() {
    await this.incomeRepository.testRepo();
    return "Income teste do service";
  }
}
