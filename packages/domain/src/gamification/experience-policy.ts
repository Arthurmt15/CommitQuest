import type { Contribution } from "./contribution.js";

export class ExperiencePolicy {
  private static readonly DAILY_XP_LIMIT = 1_000;

  public calculate(contribution: Contribution): number {
    const { commits, pullRequests, issues, reviews } = contribution.metrics;
    const rawExperience =
      commits * 10 + pullRequests * 80 + issues * 30 + reviews * 50;

    // O teto diário reduz o incentivo a contribuições artificiais em massa.
    return Math.min(rawExperience, ExperiencePolicy.DAILY_XP_LIMIT);
  }
}
