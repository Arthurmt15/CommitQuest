import { BadRequestException, Injectable } from "@nestjs/common";
import {
  Contribution,
  DomainError,
  ExperiencePolicy,
  GitHubUsername,
  Player,
  type PlayerSnapshot
} from "@commitquest/domain";
import type { PreviewQueryDto } from "./preview-query.dto.js";

@Injectable()
export class GamificationService {
  public preview(username: string, query: PreviewQueryDto): PlayerSnapshot {
    try {
      const player = new Player(
        GitHubUsername.create(username),
        new ExperiencePolicy()
      );

      player.register(
        new Contribution("preview", new Date(), {
          commits: query.commits,
          pullRequests: query.pullRequests,
          issues: query.issues,
          reviews: query.reviews
        })
      );

      return player.snapshot();
    } catch (error: unknown) {
      if (error instanceof DomainError) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}
