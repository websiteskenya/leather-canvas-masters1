import { WhatsAppIcon } from "./WhatsAppIcon";
import { hello, waLink } from "@/lib/wa";

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
