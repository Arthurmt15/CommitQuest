import { BadRequestException } from "@nestjs/common";
import { describe, expect, it } from "vitest";
import { GamificationService } from "./gamification.service.js";

describe("GamificationService", () => {
  const service = new GamificationService();

  it("gera uma prévia do jogador", () => {
    expect(
      service.preview("octocat", {
        commits: 2,
        pullRequests: 1,
        issues: 0,
        reviews: 0
      })
    ).toMatchObject({ username: "octocat", experience: 100, level: 2 });
  });

  it("traduz erros do domínio para uma resposta inválida", () => {
    expect(() =>
      service.preview("-invalid", {
        commits: 0,
        pullRequests: 0,
        issues: 0,
        reviews: 0
      })
    ).toThrow(BadRequestException);
  });
});
