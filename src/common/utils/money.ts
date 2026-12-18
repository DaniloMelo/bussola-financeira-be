import { BadRequestException } from "@nestjs/common";

export class Money {
  static toCents(value: number) {
    if (!Number.isFinite(value)) {
      throw new BadRequestException("Dinheiro deve ter um valor válido");
    }

    if (!Number.isInteger(value)) {
      const truncated = Math.trunc(value * 100) / 100;
      return truncated * 100;
    }

    return value * 100;
  }

  static toReais(value: number) {
    if (!Number.isFinite(value)) {
      throw new BadRequestException("Dinheiro deve ter um valor válido");
    }

    return value / 100;
  }

  static toStringReais(value: number) {
    if (!Number.isFinite(value)) {
      throw new BadRequestException("Dinheiro deve ter um valor válido");
    }

    const formmater = (value: number) => {
      return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(value);
    };

    if (Number.isInteger(value)) {
      return formmater(Money.toReais(value));
    }

    return formmater(value);
  }
}
