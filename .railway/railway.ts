import { defineRailway, github, project, service } from "railway/iac";

export default defineRailway(() => {
  const web = service("web", {
    source: github("Vorfy-afk/agency", { branch: "main" }),
    build: "pnpm build",
    start: "pnpm start",
    healthcheck: "/",
    healthcheckTimeout: 300,
  });

  return project("agency", {
    resources: [web],
  });
});
