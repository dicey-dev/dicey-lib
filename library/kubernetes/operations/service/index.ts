import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const service: Lesson = {
  slug: "service",
  title: "Trace a Service to the right port",
  minutes: 7,
  Body,
  takeaway:
    "A Service keeps a stable address while labels, readiness and targetPort determine which listeners can answer.",
  practice:
    "Both Pods are Ready and listen on 8080. A teammate changes the Service port to 81 and leaves targetPort alone. What should a client in demo use now? What should the EndpointSlice show?",
  solution:
    "Use http://menu:81. DNS still resolves menu. The slice should still list the Pod addresses with port 8080 because only the client-facing port changed.",
  recall: {
    question:
      "Why can a Service list ready endpoints while every new connection fails?",
    explanation:
      "Readiness can test a different port from the Service’s targetPort, so a healthy Pod may receive traffic on a port with no listener.",
  },
  sources: [
    {
      title: "Kubernetes Services",
      url: "https://kubernetes.io/docs/concepts/services-networking/service/",
      note: "Follow selectors, EndpointSlices and the mapping between ports.",
    },
    {
      title: "Debug Services",
      url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/",
      note: "Work through the DNS, endpoint and Pod checks in order.",
    },
  ],
};
