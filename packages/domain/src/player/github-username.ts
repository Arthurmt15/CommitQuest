import { DomainError } from "../shared/domain-error.js";

export class GitHubUsername {
  private static readonly FORMAT = /^(?!-)[a-zA-Z0-9-]{1,39}(?<!-)$/;

  private constructor(public readonly value: string) {}

  public static create(value: string): GitHubUsername {
    const normalized = value.trim();

    if (!GitHubUsername.FORMAT.test(normalized)) {
      throw new DomainError("O nome de usuário do GitHub é inválido.");
    }

    return new GitHubUsername(normalized);
  }
}
