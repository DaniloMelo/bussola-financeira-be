import { ApiProperty } from "@nestjs/swagger";
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
} from "class-validator";
import { IsSafeString } from "src/common/validators/safe-string.validator";
import { IncomeCategory } from "src/domain/income/enums/income-type.enum";

// TODO: Validar se as props precisam de tamanho máximo e/ou mínimo

export class CreateIncomeDtoV1 {
  @IsNumber({}, { message: "Valor precisa ser um número válido." })
  @IsNotEmpty({ message: "Valor não pode estar vazio." })
  @Min(1, { message: "Valor deve ser maior que 1" })
  @ApiProperty({
    description: "Valor recebido (Cinco mil reais)",
    example: 5000,
  })
  amount!: number;

  @IsString({ message: "Nome precisa conter caracteres válidos." })
  @IsNotEmpty({ message: "Nome não pode ser espaços em branco." })
  @IsSafeString({ message: "Nome precisa conter caracteres válidos." })
  @ApiProperty({
    description: "Salário, freelance, mesada e etc",
    example: "Salário",
  })
  description!: string;

  @IsEnum(IncomeCategory, { message: "Tipo de valor recebido inválido." })
  @ApiProperty({
    description: "Tipo de valor recebido.",
    example: "SALARY",
  })
  category!: IncomeCategory;

  @IsDateString({}, { message: "Data do recebimento inválida" })
  @ApiProperty({
    description: "Data do recebimento.",
    example: "2026-12-17T10:30:00.000Z",
  })
  date!: string;

  @IsString({ message: "ID do usuário precisa conter caracteres válidos." })
  @IsNotEmpty({ message: "ID do usuário não pode ser espaços em branco." })
  @IsSafeString({ message: "ID do usuário precisa conter caracteres válidos." })
  @ApiProperty({
    description: "Id do usário logado",
    example: "user-id-example-123",
  })
  userId!: string;
}
