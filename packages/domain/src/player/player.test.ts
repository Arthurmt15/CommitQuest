import { describe, expect, it } from "vitest";
import { Contribution } from "../gamification/contribution.js";
import { ExperiencePolicy } from "../gamification/experience-policy.js";
import { GitHubUsername } from "./github-username.js";
import { Player } from "./player.js";

const contribution = (id = "event-1") =>
  new Contribution(id, new Date("2026-01-01"), {
    commits: 5,
    pullRequests: 1,
    issues: 1,
    reviews: 1
  });

describe("Player", () => {
  it("converte contribuições em experiência e nível", () => {
    const player = new Player(
      GitHubUsername.create("octocat"),
      new ExperiencePolicy()
    );

    player.register(contribution());

    expect(player.snapshot()).toEqual({
      username: "octocat",
      experience: 210,
      level: 2,
      nextLevelAt: 400
    });
  });

  it("ignora uma contribuição já processada", () => {
    const player = new Player(
      GitHubUsername.create("octocat"),
      new ExperiencePolicy()
    );

    player.register(contribution());
    player.register(contribution());

    expect(player.snapshot().experience).toBe(210);
  });

  it("aplica o teto ao total diário e o reinicia no dia seguinte", () => {
    const player = new Player(
      GitHubUsername.create("octocat"),
      new ExperiencePolicy()
    );
    const metrics = {
      commits: 100,
      pullRequests: 0,
      issues: 0,
      reviews: 0
    };

    player.register(
      new Contribution("day-1-a", new Date("2026-01-01T10:00:00Z"), metrics)
    );
    player.register(
      new Contribution("day-1-b", new Date("2026-01-01T18:00:00Z"), metrics)
    );
    player.register(
      new Contribution("day-2", new Date("2026-01-02T10:00:00Z"), metrics)
    );

    expect(player.snapshot().experience).toBe(2_000);
  });
});

describe("GitHubUsername", () => {
  it.each(["-invalid", "invalid-", "", "a".repeat(40)])(
    "rejeita o nome inválido %s",
    (username) => {
      expect(() => GitHubUsername.create(username)).toThrow(
        "O nome de usuário do GitHub é inválido."
      );
    }
  );
});

describe("ExperiencePolicy", () => {
  it("limita a experiência diária para desestimular abuso", () => {
    const policy = new ExperiencePolicy();
    const excessive = new Contribution("event-2", new Date(), {
      commits: 10_000,
      pullRequests: 0,
      issues: 0,
      reviews: 0
    });

    expect(policy.calculate(excessive)).toBe(1_000);
  });
});

describe("Contribution", () => {
  it("exige um identificador", () => {
    expect(
      () =>
        new Contribution(" ", new Date(), {
          commits: 0,
          pullRequests: 0,
          issues: 0,
          reviews: 0
        })
    ).toThrow("A contribuição precisa de um identificador.");
  });

  it("rejeita métricas negativas ou fracionadas", () => {
    expect(
      () =>
        new Contribution("event-invalid", new Date(), {
          commits: -1,
          pullRequests: 0,
          issues: 0,
          reviews: 0
        })
    ).toThrow("commits deve ser um inteiro não negativo.");
  });

  it("rejeita uma data inválida", () => {
    expect(
      () =>
        new Contribution("event-invalid-date", new Date("invalid"), {
          commits: 0,
          pullRequests: 0,
          issues: 0,
          reviews: 0
        })
    ).toThrow("A contribuição precisa de uma data válida.");
  });
});
