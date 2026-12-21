import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { IncomeService } from "../../services/income.service";
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { CreateIncomeDtoV1 } from "./dto/create-income.dto";
import { CurrentUser } from "src/common/decorators/current-user.decorator";
import { JwtAuthGuard } from "src/infra/auth/guards/jwt-auth.guard";

@Controller({ path: "income", version: "1" })
@ApiTags("income-v1")
export class IncomeControllerV1 {
  constructor(private readonly incomeService: IncomeService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Cria um novo valor de renda" })
  @ApiBearerAuth("access-token")
  @ApiHeader({
    name: "Authorization",
    description: "Bearer <access_token>",
  })
  @ApiResponse({
    status: 201,
    description: "Retorna mensagem de sucesso ao criar nova renda",
    example: {
      message: "Nova renda adicionada com sucesso",
    },
  })
  create(
    @CurrentUser("id") userId: string,
    @Body() incomeInputData: CreateIncomeDtoV1,
  ) {
    return this.incomeService.create({ ...incomeInputData, userId });
  }

  // @Get()
  // @ApiOperation({ summary: "Retorna todas as despesas" })
  // getIncomes() {
  //   return this.incomeService.getIncomes();
  // }

  // ==
  // @Get()
  // @ApiOperation({ summary: "adsdasd" })
  // getExpByMonth(@Query("month", ParseIntPipe) month: number) {
  //   return this.incomeService.getExpByMonth(month);
  // }
}
