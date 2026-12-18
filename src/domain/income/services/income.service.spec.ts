import { Test, TestingModule } from "@nestjs/testing";
import { IncomeService } from "./income.service";
import { IncomeRepository } from "../repositories/income.repository";
import { IncomeCategory } from "../enums/income-type.enum";

const mockIncomeRepository = {
  create: jest.fn(),
};

describe("IncomeService", () => {
  let incomeService: IncomeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IncomeService,
        { provide: IncomeRepository, useValue: mockIncomeRepository },
      ],
    }).compile();

    incomeService = module.get<IncomeService>(IncomeService);
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("create", () => {
    it("should create new income", async () => {
      const input = {
        description: "Salário",
        amount: 5000000,
        category: IncomeCategory.SALARY,
        date: "2026-12-17T10:30:00.000Z",
        userId: "test-user-id",
      };

      const result = await incomeService.create(input);

      expect(result).toEqual({
        message: "Nova renda adicionada com sucesso",
      });
    });
  });
});
