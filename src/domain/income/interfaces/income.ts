import { IncomeCategory } from "../enums/income-type.enum";

export interface ICreateIncome {
  description: string;
  amount: number;
  category: IncomeCategory;
  date: string;
  userId: string;
}
