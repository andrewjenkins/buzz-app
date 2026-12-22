import { BrowserLinkPreference } from "../../features/browser/BrowserLinkPreference";
import { LinkIcon } from "../../shared/design-system/icons";
import { SettingsGroup } from "../../shared/design-system/ui/SettingsGroup";
import { isTauri } from "@tauri-apps/api/core";
import type { PluginModule } from "../../plugins/api";
import { LinkPreview } from "./LinkPreview";
import { createLoader } from "./loader";
import { wantsCard } from "./safety";

export const inject = ["conversation", "host"];
export const apply: PluginModule["apply"] = (ctx) => {
  const loader = createLoader(ctx.host);
  ctx.effect(() => () => loader.stop());
  if (!isTauri() || !loader.available) return;
  ctx.inject(["settingsCards"], (scope) => {
    scope.settingsCards.register({
      id: "links",
      title: "Link previews",
      group: "Plugins",
      icon: LinkIcon,
      component: ({ active }) => (
        <SettingsGroup>
          <BrowserLinkPreference active={active} />
        </SettingsGroup>
      ),
    });
  });
  ctx.conversation.registerLinkPreview({
    id: "web",
    title: "Web page preview",
    matches: wantsCard,
    // The catch-all band: a plugin that previews its own sites claims them
    // at the default, 0.
    order: 100,
    // Lets the author remove a card from the composer before sending.
    drafts: true,
    component: (props) => <LinkPreview {...props} loader={loader} />,
  });
};
