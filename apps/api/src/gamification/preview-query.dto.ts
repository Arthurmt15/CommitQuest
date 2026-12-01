import { Transform } from "class-transformer";
import { IsInt, Max, Min } from "class-validator";

const toNumber = ({ value }: { value: unknown }): number => Number(value ?? 0);

export class PreviewQueryDto {
  @Transform(toNumber)
  @IsInt()
  @Min(0)
  @Max(1_000)
  public commits = 0;

  @Transform(toNumber)
  @IsInt()
  @Min(0)
  @Max(100)
  public pullRequests = 0;

  @Transform(toNumber)
  @IsInt()
  @Min(0)
  @Max(100)
  public issues = 0;

  @Transform(toNumber)
  @IsInt()
  @Min(0)
  @Max(100)
  public reviews = 0;
}
