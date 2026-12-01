import { spawnSync } from "node:child_process";

const environment = { ...process.env };

// npm transforma configurações do processo pai em variáveis que quebram o
// próprio `npm audit` na versão 12; a auditoria não precisa executar scripts.
delete environment.npm_config_allow_scripts;

const isWindows = process.platform === "win32";
const command = isWindows ? process.env.ComSpec ?? "cmd.exe" : "npm";
const argumentsList = isWindows
  ? ["/d", "/s", "/c", "npm audit --audit-level=high"]
  : ["audit", "--audit-level=high"];
const result = spawnSync(command, argumentsList, {
  env: environment,
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}

process.exitCode = result.status ?? 1;
