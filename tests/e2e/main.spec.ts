// Ces tests vérifient les parcours essentiels sans soumettre de demande réelle.
// Le serveur Playwright reçoit des coordonnées factices et Turnstile est désactivé.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const publicPages = [
  { path: "/", label: "Accueil" },
  { path: "/services", label: "Services" },
  { path: "/approche", label: "Notre approche" },
  { path: "/a-propos", label: "À propos" },
  { path: "/contact", label: "Contact" },
  { path: "/mentions-legales", label: "Mentions légales" },
  { path: "/confidentialite", label: "Confidentialité" },
];

/**
 * Vérifie une page chargée et sa structure de titres.
 *
 * @param page Page Playwright courante.
 * @param path Route publique à charger.
 * @param expectedTitle Titre propre à cette route.
 * @param expectedDescription Description propre à cette route.
 * @returns Une promesse résolue lorsque les assertions de la page sont passées.
 */
async function expectPageMetadata(
  page: Page,
  path: string,
  expectedTitle: string,
  expectedDescription: string,
): Promise<void> {
  await page.goto(path);
  await expect(page).toHaveTitle(expectedTitle);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    expectedDescription,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    path === "/" ? "https://tantalecorp.com" : `https://tantalecorp.com${path}`,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    path === "/" ? "https://tantalecorp.com" : `https://tantalecorp.com${path}`,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  const [openGraphImage, twitterImage] = await Promise.all([
    page.locator('meta[property="og:image"]').getAttribute("content"),
    page.locator('meta[name="twitter:image"]').getAttribute("content"),
  ]);
  expect(openGraphImage).toContain("/opengraph-image");
  expect(twitterImage).toContain("/twitter-image");
  if (path === "/") {
    for (const imagePath of [openGraphImage, twitterImage]) {
      const imageLocation = new URL(imagePath ?? "");
      const imageResponse = await page.request.get(
        new URL(
          `${imageLocation.pathname}${imageLocation.search}`,
          page.url(),
        ).toString(),
      );
      expect(
        imageResponse.ok(),
        `Image ${imageLocation.pathname} returned ${imageResponse.status()}: ${await imageResponse.text()}`,
      ).toBe(true);
      expect(imageResponse.headers()["content-type"]).toContain("image/png");
    }
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(
    page
      .locator("img")
      .evaluateAll((images) =>
        images.every((image) => image.hasAttribute("alt")),
      ),
  ).resolves.toBe(true);
}

test("permet de naviguer vers toutes les pages publiques", async ({ page }) => {
  await page.goto("/");

  for (const route of publicPages.slice(1)) {
    const navigationName =
      route.path === "/mentions-legales" || route.path === "/confidentialite"
        ? "Navigation de pied de page"
        : "Navigation principale";
    await page
      .getByRole("navigation", { name: navigationName })
      .getByRole("link", { name: route.label, exact: true })
      .click();
    await expect(page).toHaveURL(
      new RegExp(`${route.path.replace("/", "\\/")}$`),
    );
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("présente coordonnées et destinations de contact au bon format", async ({
  page,
}) => {
  await page.goto("/contact");

  await expect(page.locator('a[href^="tel:"]').first()).toHaveAttribute(
    "href",
    "tel:+22890123456",
  );
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute(
    "href",
    "mailto:contact@example.test?subject=Demande%20d'information",
  );
  const whatsapp = page.locator('a[href^="https://wa.me/"]').first();
  await expect(whatsapp).toHaveAttribute(
    "href",
    "https://wa.me/22890123456?text=Bonjour%20Tantale%20Corp%2C%20j'aimerais%20discuter%20d'un%20projet.",
  );
  await expect(whatsapp).toHaveAttribute("target", "_blank");
  await expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
});

test("annonce les erreurs de validation sans appeler l’action serveur", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByLabel("Nom", { exact: true }).fill(" ");
  await page.getByLabel("Nom", { exact: true }).clear();
  await page.getByRole("button", { name: "Envoyer la demande" }).click();

  await expect(page.locator("#contact-nom-error")).toContainText(
    "Le nom doit contenir entre 2 et 100 caractères.",
  );
  await expect(page.locator("#contact-service-error")).toContainText(
    "Choisissez un service dans la liste.",
  );
  await expect(page.locator("#contact-message-error")).toContainText(
    "Le message doit contenir au moins 10 caractères.",
  );
  await expect(page.locator("#contact-consent-error")).toContainText(
    "Votre consentement est nécessaire pour envoyer la demande.",
  );
});

test("exige au moins un e-mail ou un téléphone", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Nom", { exact: true }).fill("Amina Kossi");
  await page.getByLabel("Service souhaité").selectOption({
    label: "Développement web",
  });
  await page
    .getByLabel("Message", { exact: true })
    .fill("Je souhaite présenter un projet.");
  await page
    .getByLabel(
      "J’accepte que mes données soient utilisées pour répondre à ma demande.",
    )
    .check();
  await page.getByRole("button", { name: "Envoyer la demande" }).click();

  await expect(page.locator("#contact-email-error")).toContainText(
    "Indiquez un e-mail ou un téléphone.",
  );
});

test("exige le consentement même avec une coordonnée fournie", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByLabel("Nom", { exact: true }).fill("Amina Kossi");
  await page.getByLabel("E-mail", { exact: true }).fill("amina@example.test");
  await page.getByLabel("Service souhaité").selectOption({
    label: "Développement web",
  });
  await page
    .getByLabel("Message", { exact: true })
    .fill("Je souhaite présenter un projet.");
  await page.getByRole("button", { name: "Envoyer la demande" }).click();

  await expect(page.locator("#contact-consent-error")).toContainText(
    "Votre consentement est nécessaire pour envoyer la demande.",
  );
});

test("sert une 404 en français avec des liens de récupération", async ({
  page,
}) => {
  const response = await page.goto("/route-inconnue-pour-test");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page introuvable" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Retour à l’accueil" }),
  ).toHaveAttribute("href", "/");
  await expect(
    page.locator("#contenu").getByRole("link", { name: "Nous contacter" }),
  ).toHaveAttribute("href", "/contact");
});

test("expose le sitemap, robots, les icônes et le manifeste", async ({
  request,
}) => {
  const [sitemap, robots, manifest, icon, appleIcon] = await Promise.all([
    request.get("/sitemap.xml"),
    request.get("/robots.txt"),
    request.get("/manifest.webmanifest"),
    request.get("/icon.png"),
    request.get("/apple-icon.png"),
  ]);

  expect(sitemap.ok()).toBe(true);
  const sitemapXml = await sitemap.text();
  for (const route of publicPages) {
    expect(sitemapXml).toContain(`https://tantalecorp.com${route.path}`);
  }
  expect(sitemapXml).not.toContain("route-inconnue-pour-test");

  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Allow: /");
  expect(await robots.text()).toContain(
    "Sitemap: https://tantalecorp.com/sitemap.xml",
  );

  expect(manifest.ok()).toBe(true);
  expect(await manifest.text()).toContain("/icon.png");
  expect(icon.ok()).toBe(true);
  expect(appleIcon.ok()).toBe(true);
});

test("publie les données structurées d’organisation sans valeur inventée", async ({
  page,
}) => {
  await page.goto("/");
  const organization = await page
    .locator('script[type="application/ld+json"]')
    .evaluate((element) => JSON.parse(element.textContent ?? "{}"));

  expect(organization).toMatchObject({
    "@type": "Organization",
    name: "Tantale Corp",
    url: "https://tantalecorp.com",
    logo: "https://tantalecorp.com/logos/04_icone_couleur.svg",
    email: "contact@example.test",
    telephone: "+228 90 12 34 56",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lomé",
      addressCountry: "Togo",
    },
  });
  expect(organization.address.streetAddress).toBeUndefined();
});

test("applique les en-têtes de sécurité en mode Report-Only", async ({
  request,
}) => {
  const response = await request.get("/");
  const headers = response.headers();

  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["content-security-policy-report-only"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["content-security-policy"]).toBeUndefined();
});

for (const route of publicPages) {
  test(`métadonnées et structure correctes sur ${route.path}`, async ({
    page,
  }) => {
    await page.goto(route.path);
    const title = await page.title();
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");

    expect(title).toBeTruthy();
    expect(description).toBeTruthy();
    await expectPageMetadata(page, route.path, title, description ?? "");
  });
}

for (const route of ["/", "/services", "/approche", "/contact"]) {
  test(`accessibilité axe sans problème sérieux ou critique sur ${route}`, async ({
    page,
  }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const severeViolations = results.violations.filter(
      (violation) =>
        violation.impact === "serious" || violation.impact === "critical",
    );

    expect(
      severeViolations.map(({ id, impact, description, nodes }) => ({
        id,
        impact,
        description,
        affected: nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });
}
