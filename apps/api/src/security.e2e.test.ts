import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApplication } from "./app.factory.js";

describe("API security", () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("envia headers defensivos sem revelar a tecnologia", async () => {
    const response = await request(app.getHttpServer()).get("/health");

    expect(response.status).toBe(200);
    expect(response.headers).toMatchObject({
      "content-security-policy": expect.stringContaining("default-src 'self'"),
      "cross-origin-opener-policy": "same-origin",
      "referrer-policy": "no-referrer",
      "strict-transport-security": expect.stringContaining("max-age="),
      "x-content-type-options": "nosniff",
      "x-frame-options": "SAMEORIGIN"
    });
    expect(response.headers["x-powered-by"]).toBeUndefined();
  });

  it.each([
    ["injeção", "x'%20OR%201=1--"],
    ["XSS", "%3Cscript%3Ealert(1)%3C%2Fscript%3E"]
  ])("rejeita payload de %s", async (_attack, payload) => {
    const response = await request(app.getHttpServer()).get(
      `/gamification/preview/${payload}`
    );

    expect(response.status).toBe(400);
    expect(JSON.stringify(response.body)).not.toContain("<script>");
  });

  it.each(["/.env", "/.git/config"])(
    "não expõe o caminho sensível %s",
    async (path) => {
      const response = await request(app.getHttpServer()).get(path);

      expect(response.status).toBe(404);
      expect(JSON.stringify(response.body)).not.toMatch(
        /DATABASE_URL|GITHUB_CLIENT_SECRET|\[core\]/
      );
    }
  );

  it("bloqueia excesso de requisições", async () => {
    const responses = await Promise.all(
      Array.from({ length: 35 }, () =>
        request(app.getHttpServer()).get("/health")
      )
    );

    expect(responses.some((response) => response.status === 429)).toBe(true);
  });
});
