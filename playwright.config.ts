// Ce fichier configure les parcours navigateur et leur serveur de test isolé.
// Les coordonnées et clés sont fictives ; les scénarios ne soumettent aucune demande.
import { defineConfig, devices } from "@playwright/test";

const fakeEnvironment = {
  DATABASE_URL: "postgresql://test:test@127.0.0.1:5432/tantale_test",
  DIRECT_URL: "postgresql://test:test@127.0.0.1:5432/tantale_test",
  RESEND_API_KEY: "playwright_fake_resend_key",
  CONTACT_TO_EMAIL: "contact@example.test",
  RESEND_FROM_EMAIL: "site@example.test",
  TURNSTILE_SECRET_KEY: "playwright_fake_turnstile_secret",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
  UPSTASH_REDIS_REST_URL: "https://playwright-fake.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "playwright_fake_upstash_token",
  NEXT_PUBLIC_WHATSAPP: "22890123456",
  NEXT_PUBLIC_EMAIL: "contact@example.test",
  NEXT_PUBLIC_PHONE: "+228 90 12 34 56",
  NEXT_PUBLIC_ADDRESS: "",
  NEXT_PUBLIC_SITE_URL: "https://tantalecorp.com",
  RATE_LIMIT_MAX: "5",
  RATE_LIMIT_WINDOW_MIN: "60",
};

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      testMatch: /main\.spec\.ts/u,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      testMatch: /mobile\.spec\.ts/u,
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: fakeEnvironment,
  },
});
