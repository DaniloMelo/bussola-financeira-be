import { Money } from "./money";

describe("Money", () => {
  it("Should convert reais (float) to centavos", () => {
    const result = Money.toCents(1.23);
    expect(result).toBe(123);
  });

  it("should keep only two decimals and convert reais to centavos", () => {
    const result = Money.toCents(1.2345);
    expect(result).toBe(123);
  });

  it("Should convert reais (int) to centavos", () => {
    const result = Money.toCents(1);
    expect(result).toBe(100);
  });

  it("should conver centavos to rais", () => {
    const result = Money.toReais(123);
    expect(result).toBe(1.23);
  });

  it("should format reais (float) to string reais representation", () => {
    const expected = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(1.23);

    const result = Money.toStringReais(1.23);

    expect(result).toBe(expected);
  });

  it("should format reais (int) to string reais representation", () => {
    const expected = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(123 / 100);

    const result = Money.toStringReais(123);

    expect(result).toBe(expected);
  });
});
