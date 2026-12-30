import type { Subject } from "@/lib/catalog";
import { ai } from "./ai";
import { kubernetes } from "./kubernetes";
import { tailscaleNetworking } from "./tailscale-networking";

// Register reviewed subjects here, in shelf order.
export const library: Subject[] = [ai, kubernetes, tailscaleNetworking];
