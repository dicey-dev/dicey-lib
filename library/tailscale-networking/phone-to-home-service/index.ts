import type { Module } from "@/lib/catalog";
import { lesson as controlAndData } from "./control-and-data";
import { lesson as natAndDerp } from "./nat-and-derp";
import { lesson as dnsAndRouting } from "./dns-and-routing";
import { lesson as privateHttps } from "./private-https";
import { lesson as exposingServices } from "./exposing-services";

export const phoneToHomeService: Module = {
  slug: "phone-to-home-service",
  title: "From phone to home service",
  goal: "Trace a private HTTPS request from cellular data to a Linux home server across identities, NAT traversal, MagicDNS, routing, TLS, and service exposure modes.",
  lessons: [
    controlAndData,
    natAndDerp,
    dnsAndRouting,
    privateHttps,
    exposingServices,
  ],
};
