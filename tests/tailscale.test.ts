import assert from "node:assert/strict";
import test from "node:test";
import {
  describePlane,
  NETWORKS,
  PHONE_IDENTITY,
} from "../library/tailscale-networking/phone-to-home-service/control-and-data/model";
import {
  canTraverseDirectly,
  evaluateStep,
} from "../library/tailscale-networking/phone-to-home-service/nat-and-derp/model";
import { tracePacket } from "../library/tailscale-networking/phone-to-home-service/dns-and-routing/model";
import { evaluateChallenge } from "../library/tailscale-networking/phone-to-home-service/private-https/model";
import { evaluateExposure } from "../library/tailscale-networking/phone-to-home-service/exposing-services/model";

test("roaming changes only the outer endpoint while keeping the tailnet IP constant", () => {
  const wifi = describePlane("home-wifi", "data");
  const cellular = describePlane("cellular", "data");
  assert.notEqual(wifi.network.outerEndpoint, cellular.network.outerEndpoint);
  assert.equal(wifi.innerUnchanged, true);
  assert.equal(cellular.innerUnchanged, true);
  assert.match(cellular.coordinationTraffic, /0 photo bytes/);
  assert.match(
    describePlane("cafe-wifi", "control").coordinationTraffic,
    new RegExp(PHONE_IDENTITY.publicKey),
  );
  assert.notEqual(
    NETWORKS["cafe-wifi"].outerEndpoint,
    NETWORKS["home-wifi"].outerEndpoint,
  );
});

test("NAT traversal succeeds directly in the permissive easy-NAT model when UDP is open", () => {
  assert.equal(canTraverseDirectly("easy", "easy"), true);
  assert.equal(canTraverseDirectly("hard", "easy"), true);
  assert.equal(canTraverseDirectly("easy", "hard"), true);
  assert.equal(canTraverseDirectly("hard", "hard"), false);
  assert.equal(canTraverseDirectly("blocked", "easy"), false);

  const direct = evaluateStep("hard", "easy", 4);
  assert.equal(direct.path, "direct");
  assert.equal(direct.derpReadsPlaintext, false);

  const relayed = evaluateStep("hard", "hard", 4);
  assert.equal(relayed.path, "derp");
  assert.ok(relayed.latencyMs > direct.latencyMs);
  assert.equal(relayed.derpReadsPlaintext, false);

  const blocked = evaluateStep("blocked", "easy", 4);
  assert.equal(blocked.path, "derp");
  assert.equal(blocked.derpReadsPlaintext, false);
});

test("MagicDNS and longest-prefix routing keep tailnet traffic separate from public browsing", () => {
  const tailnetDns = tracePacket("tailnet", 1);
  assert.equal(tailnetDns.dnsLeftPhone, false);
  assert.equal(tailnetDns.resolvedIp, "100.64.0.4");

  const tailnetRoute = tracePacket("tailnet", 2);
  assert.equal(
    tailnetRoute.routes.find((r) => r.matched)?.iface,
    "tailscale0",
  );

  const publicRoute = tracePacket("public", 2);
  assert.equal(publicRoute.dnsLeftPhone, true);
  assert.equal(
    publicRoute.routes.find((r) => r.matched)?.iface,
    "rmnet0 (5G)",
  );
  assert.equal(publicRoute.usesTailscale, false);
});

test("DNS-01 issues a private HTTPS certificate without opening port 80", () => {
  const httpFail = evaluateChallenge("http-01", 4);
  assert.equal(httpFail.inboundPortNeeded, true);
  assert.equal(httpFail.blocked, true);
  assert.equal(httpFail.succeeded, false);

  const dnsSuccess = evaluateChallenge("dns-01", 4);
  assert.equal(dnsSuccess.inboundPortNeeded, false);
  assert.equal(dnsSuccess.privateKeyLeavesServer, false);
  assert.equal(dnsSuccess.succeeded, true);
  assert.equal(dnsSuccess.blocked, false);
});

test("service exposure modes progress from raw host ports to Serve to per-service identities", () => {
  const host = evaluateExposure("host", "guest");
  const serve = evaluateExposure("serve", "guest");
  const perService = evaluateExposure("per-service", "guest");

  assert.equal(host.hasAutoHttps, false);
  assert.equal(host.guestReachesHost, true);

  assert.equal(serve.hasAutoHttps, true);
  assert.equal(serve.tailnetNodes.length, 1);
  assert.equal(serve.guestReachesHost, true);

  assert.equal(perService.hasAutoHttps, true);
  assert.equal(perService.tailnetNodes.length, 2);
  assert.equal(perService.guestReachesHost, false);
  assert.equal(perService.photosUrl, "https://photos.otter-pike.ts.net");
  assert.equal(perService.notesUrl, "https://notes.otter-pike.ts.net");
});
