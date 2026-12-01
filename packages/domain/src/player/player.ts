import type { Contribution } from "../gamification/contribution.js";
import { ExperiencePolicy } from "../gamification/experience-policy.js";
import type { GitHubUsername } from "./github-username.js";

export interface PlayerSnapshot {
  username: string;
  experience: number;
  level: number;
  nextLevelAt: number;
}

export class Player {
  private readonly contributionIds = new Set<string>();
  private experience = 0;

  public constructor(
    public readonly username: GitHubUsername,
    private readonly experiencePolicy: ExperiencePolicy
  ) {}

  public register(contribution: Contribution): void {
    // Webhooks do GitHub podem ser reenviados; a idempotência evita XP duplicado.
    if (this.contributionIds.has(contribution.id)) {
      return;
    }

    this.experience += this.experiencePolicy.calculate(contribution);
    this.contributionIds.add(contribution.id);
  }

  public snapshot(): PlayerSnapshot {
    const level = Math.floor(Math.sqrt(this.experience / 100)) + 1;

    return {
      username: this.username.value,
      experience: this.experience,
      level,
      nextLevelAt: level * level * 100
    };
  }
}
