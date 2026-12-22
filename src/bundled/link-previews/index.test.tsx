// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  openLinksInBrowser,
  setOpenLinksInBrowser,
} from "../../features/browser/link-preference";
import type { SettingsCard } from "../../features/settings/service";
import { apply } from "./index";

vi.mock("@tauri-apps/api/core", async (original) => ({
  ...(await original<typeof import("@tauri-apps/api/core")>()),
  isTauri: () => true,
}));

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("shares the browser preference with Appearance", () => {
  const register = vi.fn<(card: SettingsCard) => void>();
  const scope = { settingsCards: { register } };
  const ctx = {
    host: { readPage: vi.fn() },
    effect: vi.fn(),
    conversation: { registerLinkPreview: vi.fn() },
    inject: (_: string[], setup: (context: typeof scope) => void) =>
      setup(scope),
  };
  apply(ctx as unknown as Parameters<typeof apply>[0]);
  const Settings = register.mock.calls[0]?.[0].component;
  if (!Settings) throw new Error("Missing Link previews settings");
  render(<Settings active={() => true} />);
  const toggle = screen.getByRole("switch", {
    name: "Open links in your browser",
  });
  expect(toggle).not.toBeChecked();
  fireEvent.click(toggle);
  expect(openLinksInBrowser()).toBe(true);
  act(() => setOpenLinksInBrowser(false));
  expect(toggle).not.toBeChecked();
});
