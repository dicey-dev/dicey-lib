import type { Subject } from "@/lib/catalog";
import { ai } from "./ai";
import { kubernetes } from "./kubernetes";

// Register reviewed subjects here, in shelf order.
export const library: Subject[] = [ai, kubernetes];
