import type { Contribution } from "./contribution.js";

export class ExperiencePolicy {
  private static readonly DAILY_XP_LIMIT = 1_000;

  public calculate(
    contribution: Contribution,
    experienceAwardedToday = 0
  ): number {
    const { commits, pullRequests, issues, reviews } = contribution.metrics;
    const rawExperience =
      commits * 10 + pullRequests * 80 + issues * 30 + reviews * 50;
    const remainingDailyExperience = Math.max(
      ExperiencePolicy.DAILY_XP_LIMIT - experienceAwardedToday,
      0
    );

    // O saldo diário impede contornar o teto dividindo atividades em eventos.
    return Math.min(rawExperience, remainingDailyExperience);
  }
}
