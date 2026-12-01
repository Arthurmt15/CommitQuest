import { Controller, Get, Param, Query } from "@nestjs/common";
import type { PlayerSnapshot } from "@commitquest/domain";
import { GamificationService } from "./gamification.service.js";
import { PreviewQueryDto } from "./preview-query.dto.js";

@Controller("gamification")
export class GamificationController {
  public constructor(private readonly service: GamificationService) {}

  @Get("preview/:username")
  public preview(
    @Param("username") username: string,
    @Query() query: PreviewQueryDto
  ): PlayerSnapshot {
    return this.service.preview(username, query);
  }
}
