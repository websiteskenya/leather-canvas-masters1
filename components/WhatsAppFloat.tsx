import { ChooserLink } from "./ContactChooser";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <ChooserLink className="wa-float" label="Chat with us on WhatsApp">
      <WhatsAppIcon />
      <span>Chat on WhatsApp</span>
    </ChooserLink>
  );
}
