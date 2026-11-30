import { CASE, HEADING, AUTH_CARD, CHECKLIST } from "./common.mjs"

export default [

  // --- Getting started -----------------------------------------------------------------
  {
    out: "images/getting-started/create-account/signup.png",
    url: "/signup", loggedOut: true, ready: "button:has-text('Sign up with email')",
    zoom: { target: AUTH_CARD, padding: 48 },
  },
  {
    out: "images/getting-started/create-account/login.png",
    url: "/login", loggedOut: true, ready: "input[type=password]",
    zoom: { target: AUTH_CARD, padding: 48 },
    highlight: "a[href$='/forgot']",
  },
  {
    out: "images/getting-started/create-account/forgot.png",
    url: "/forgot", loggedOut: true, ready: "input[type=email]",
    zoom: { target: AUTH_CARD, padding: 48 },
  },
  {
    // Filled with example values; Create organization is never pressed.
    out: "images/getting-started/create-organization/form.png",
    url: "/organizations/new", ready: "text=Create your organization",
    steps: async (page, { click }) => {
      await page.getByLabel("Organization name").fill("Burger Bros.")
      await click(page.getByRole("button", { name: "Restaurant" }))
      await click(page.getByRole("button", { name: "2-5" }))
      await page.evaluate(() => document.activeElement?.blur())
    },
    zoom: { target: AUTH_CARD, padding: 32 },
  },
  {
    out: "images/getting-started/checklist/sidebar-item.png",
    url: "/home", sidebar: true,
    zoom: { target: "button:has-text('Set up your workspace')", padding: 40 },
    highlight: "button:has-text('Set up your workspace')",
  },
  {
    out: "images/getting-started/checklist/panel.png",
    url: "/home", sidebar: true,
    steps: async (page, { click }) => {
      await click(page.getByRole("button", { name: "Set up your workspace" }))
      await page.locator(CHECKLIST).waitFor()
    },
    keepChecklist: true,
    zoom: { target: CHECKLIST, padding: 4 },
  },
  {
    out: "images/getting-started/connect-first-channel/add-integration.png",
    url: "/settings/integrations", ready: "button:has-text('Add integration')",
    steps: async (page, { click }) => {
      await click(page.getByRole("button", { name: "Add integration" }))
      await page.locator("[role=dialog]").waitFor()
    },
    zoom: { target: "[role=dialog]", padding: 4 },
    highlight: "[role=dialog] .cursor-pointer:has(h4:text-is('Google'))",
  },
]
