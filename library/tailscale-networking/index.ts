import type { Subject } from "@/lib/catalog";
import { Roadmap } from "./Roadmap";
import { phoneToHomeService } from "./phone-to-home-service";

export const tailscaleNetworking: Subject = {
  slug: "tailscale-networking",
  title: "Tailscale & networking",
  summary:
    "How does a phone reach a private home service without opening router ports?",
  cover: "/art/tailscale-networking.svg",
  Roadmap,
  modules: [phoneToHomeService],
};
