import { Button } from "../../shared/design-system/ui/Button";
import { ToastNotice } from "../../shared/design-system/ui/Toast";
import { SwitchPreferenceRow } from "../../shared/design-system/ui/SwitchPreferenceRow";
import {
  setOpenLinksInBrowser,
  useOpenLinksInBrowser,
} from "./link-preference";

export function BrowserLinkPreference({ active }: { active(): boolean }) {
  const linksInBrowser = useOpenLinksInBrowser();
  return (
    <>
      <SwitchPreferenceRow
        label="Open links in your browser"
        description="Web links that would open in a Buzz panel, such as GitHub pages and apps, open in your default browser instead. Buzz message links still open here."
        checked={linksInBrowser.enabled}
        onCheckedChange={(next) => {
          if (active()) setOpenLinksInBrowser(next);
        }}
      />
      {active() && linksInBrowser.unsaved && (
        <ToastNotice
          title="Link preference wasn’t saved"
          description="This choice is active, but could not be saved on this device. Try again."
        >
          <Button
            type="button"
            size="sm"
            onClick={() => {
              if (active()) setOpenLinksInBrowser(linksInBrowser.enabled);
            }}
          >
            Retry saving link preference
          </Button>
        </ToastNotice>
      )}
    </>
  );
}
