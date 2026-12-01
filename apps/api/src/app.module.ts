import { Module } from "@nestjs/common";
import { GamificationModule } from "./gamification/gamification.module.js";
import { HealthController } from "./health/health.controller.js";

@Module({
  imports: [GamificationModule],
  controllers: [HealthController]
})
export class AppModule {}
