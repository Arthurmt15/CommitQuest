import { DomainError } from "../shared/domain-error.js";

export interface ContributionMetrics {
  commits: number;
  pullRequests: number;
  issues: number;
  reviews: number;
}

export class Contribution {
  public constructor(
    public readonly id: string,
    public readonly occurredAt: Date,
    public readonly metrics: ContributionMetrics
  ) {
    if (id.trim().length === 0) {
      throw new DomainError("A contribuição precisa de um identificador.");
    }

    if (Number.isNaN(occurredAt.getTime())) {
      throw new DomainError("A contribuição precisa de uma data válida.");
    }

    for (const [name, value] of Object.entries(metrics)) {
      if (!Number.isInteger(value) || value < 0) {
        throw new DomainError(`${name} deve ser um inteiro não negativo.`);
      }
    }
  }
}
