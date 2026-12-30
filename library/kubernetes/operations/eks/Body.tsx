"use client";
import { useState } from "react";
import { Choices, Code, Lab, Route } from "../Lab";

const actions = [
  "Add app replicas",
  "Raise node group maximum",
  "Fix ALB check",
  "Restart the app",
];
export function Body() {
  const [incident, setIncident] = useState(0);
  const [answer, setAnswer] = useState(-1);
  const correct = answer === incident + 1;
  const full = incident === 0 && !correct;
  const wrongPath = incident === 1 && !correct;
  return (
    <>
      <p>
        The menu app now runs on Amazon Elastic Kubernetes Service (EKS). The
        HPA wants five Pods. Four can fit on two workers, and the node group is
        already at its maximum of two. Cluster Autoscaler can request another
        worker within the group’s limits. An Application Load Balancer (ALB)
        checks the app at <code>/ready</code>.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Which change could get the fifth Pod
        serving? Choose a repair, then try the second incident with all five
        Pods Ready.
      </p>
      <Lab title="Incident desk">
        <Choices
          label="Incident"
          options={["Pending Pod", "Unhealthy targets"]}
          value={incident}
          onChange={(i) => {
            setIncident(i);
            setAnswer(-1);
          }}
        />
        <div role="status" className="space-y-3">
          <Route
            steps={[
              "Internal client",
              "Application Load Balancer",
              wrongPath
                ? "Health check · /health → 404"
                : "Health check · /ready → 200",
              full ? "4 ready · 1 Pending" : "5 ready · 0 Pending",
            ]}
          />
          <div className="rounded-lg bg-[var(--faint)] p-3 font-mono text-xs sm:text-sm">
            {full
              ? "FailedScheduling · Insufficient cpu"
              : wrongPath
                ? "Target.ResponseCodeMismatch"
                : "All five targets healthy"}
            <br />
            {full ? "Workers 2 / max 2" : "Workers 3 / max 3"}
          </div>
        </div>
        <Choices
          label="Proposed repair"
          options={actions}
          value={answer}
          onChange={setAnswer}
        />
        <div role="status">
          {answer === -1
            ? "Try a repair. Each choice starts from the original incident."
            : correct
              ? incident === 0
                ? "The configured Cluster Autoscaler can now add a third worker. The fifth Pod fits and passes both checks."
                : "The load balancer now checks /ready. Its health check finally agrees with Kubernetes."
              : [
                  "The HPA already wants five. Another desired replica would fix neither placement nor the health check.",
                  "Every Pod already fits. Check the HTTP response from the target.",
                  "The existing targets already return 200. Check the Pending Pod’s scheduling event.",
                  "A restart cannot change the node group ceiling or the path the load balancer probes.",
                ][answer]}
        </div>
      </Lab>
      <h2>Decide who operates each part</h2>
      <p>
        With kubeadm you maintain the API servers and etcd. With EKS, AWS
        manages the Kubernetes control plane. This example uses standard EKS
        with managed groups of EC2 worker instances. The VPC CNI plugin gives
        Pods addresses on the cloud network. The AWS Load Balancer Controller
        watches Ingress rules and configures the ALB.
      </p>
      <ol>
        <li>
          <strong>Plan the network.</strong> Choose a virtual private cloud
          (VPC), subnets in at least two Availability Zones, enough free
          addresses for Pods and load balancers, and a controlled route to the
          cluster API. The Kubernetes API endpoint and the menu endpoint serve
          different clients.
        </li>
        <li>
          <strong>Bring up workers.</strong> Plan the cluster and node IAM
          roles, create the cluster and add a managed node group with minimum,
          desired and maximum sizes. Check node readiness, DNS and networking.
          Arrange limited cluster access and verify the kubectl context before
          any change.
        </li>
        <li>
          <strong>Prepare the controllers.</strong> Verify resource metrics,
          node group discovery, scaling permissions and the load balancer
          controller’s AWS permissions. Grant each workload only the access it
          needs. EKS Pod Identity can associate a role with a Kubernetes service
          account when the agent and supported SDK are in place.
        </li>
        <li>
          <strong>Reuse the workload.</strong> In a fresh demo namespace, apply
          the menu Deployment, Service and HPA from earlier. Check rollout
          status and endpoints. Spread replicas across zones using{" "}
          <code>topology.kubernetes.io/zone</code> when the workers span zones.
        </li>
      </ol>
      <h2>Change the entry point</h2>
      <p>
        For an internal client with VPC connectivity, this separate example
        routes through an internal ALB. It assumes suitable private subnets and
        security group rules. A phone needs a network path into the VPC or its
        own private route such as the earlier Tailscale proxy.
      </p>
      <Code>{`# internal.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: menu-internal
  annotations:
    alb.ingress.kubernetes.io/scheme: internal
    alb.ingress.kubernetes.io/target-type: ip
    alb.ingress.kubernetes.io/healthcheck-path: /ready
spec:
  ingressClassName: alb
  rules:
    - http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: menu
                port:
                  number: 80`}</Code>
      <p>
        The controller uses the Service to discover backends. In IP mode, the
        ALB sends traffic directly to Pod IPs on 8080. This minimal HTTP example
        isolates routing. For sensitive traffic, configure HTTPS with a matching
        certificate and review access rules.
      </p>
      <Code>{`kubectl -n demo diff -f internal.yaml
kubectl -n demo apply -f internal.yaml
kubectl -n demo describe ingress menu-internal
kubectl -n demo get hpa,pods
kubectl -n demo describe pod menu-pending`}</Code>
      <p>
        Substitute the actual Pending Pod name for <code>menu-pending</code>.
        Compare its events with node group limits, autoscaler logs and the ALB
        target group’s health reasons.
      </p>
      <h2>Prove the repair</h2>
      <p>
        The first incident assumes a compatible worker is available, fits the
        Pod and is within budget and quota. Raising the maximum gives the
        autoscaler room to act. On fixed VMs you would supply that capacity
        yourself.
      </p>
      <p>
        In the second incident, the app serves <code>/ready</code> but returns
        404 on <code>/health</code>. Fix the annotation in the source manifest.
        Confirm healthy targets and test a menu request from an allowed client.
        Track latency and error rate through the next rollout.
      </p>
      <p>
        A real EKS lab incurs cluster, compute and networking charges. Plan
        cleanup in advance. Remove load balancer resources through their
        controllers before retiring workers and the cluster, then verify
        remaining billable resources.
      </p>
    </>
  );
}
