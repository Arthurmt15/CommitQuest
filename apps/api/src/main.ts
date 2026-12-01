import { createApplication } from "./app.factory.js";

async function bootstrap(): Promise<void> {
  const app = await createApplication();
  await app.listen(process.env.PORT ?? 3001);
}

void bootstrap();
