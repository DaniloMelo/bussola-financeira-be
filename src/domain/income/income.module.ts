import { Module } from "@nestjs/common";
import { PrismaModule } from "src/infra/prisma/prisma.module";
import { IncomeControllerV1 } from "./controllers/v1/income.controller";
import { IncomeService } from "./services/income.service";
import { IncomeRepository } from "./repositories/income.repository";

@Module({
  imports: [PrismaModule],
  controllers: [IncomeControllerV1],
  providers: [IncomeRepository, IncomeService],
  exports: [],
})
export class IncomeModule {}
