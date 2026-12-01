import { render, screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("apresenta a proposta e a prévia do jogador", () => {
    render(createElement(Hero));

    expect(
      screen.getByRole("heading", {
        name: "Transforme contribuições em uma jornada lendária."
      })
    ).toBeInTheDocument();
    expect(screen.getByText("@octocat")).toBeInTheDocument();
    expect(screen.getByText("Primeiro PR")).toBeInTheDocument();
  });
});
