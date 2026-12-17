import { Controller, Get } from "@nestjs/common";
import { IncomeService } from "../../services/income.service";
import { ApiTags } from "@nestjs/swagger";

@Controller({ path: "income", version: "1" })
@ApiTags("income-v1")
export class IncomeControllerV1 {
  constructor(private readonly incomeService: IncomeService) {}

  @Get("/teste")
  test() {
    return this.incomeService.test();
  }
}
