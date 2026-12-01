import { Hero } from "@/components/hero";
import { connection } from "next/server";

export default async function Home() {
  // CSP com nonce exige renderização por requisição para proteger cada resposta.
  await connection();
  return <Hero />;
}
