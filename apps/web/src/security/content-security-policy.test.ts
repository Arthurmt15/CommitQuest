import { describe, expect, it } from "vitest";
import { createContentSecurityPolicy } from "./content-security-policy";

describe("createContentSecurityPolicy", () => {
  it("autoriza somente scripts com o nonce da requisição", () => {
    const policy = createContentSecurityPolicy(
      "request-nonce",
      "https://api.commitquest.example"
    );

    expect(policy).toContain("script-src 'self' 'nonce-request-nonce'");
    expect(policy).toContain("connect-src 'self' https://api.commitquest.example");
    expect(policy).not.toContain("'unsafe-inline'");
    expect(policy).not.toContain("'unsafe-eval'");
  });
});
