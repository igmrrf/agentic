---
name: observability
description: "Decide what a running system must emit to be operated: service level indicators and objectives, logs, metrics, traces, health checks, dashboards, and alerts. Use when the user names observability, or asks what to log, measure, monitor, or alert on, or whether a system could be debugged in production. An outage happening now belongs to incident-response; writing the instrumentation code belongs to implementation."
---

# Observability

Observability starts from the question an operator will ask at the worst moment: **is it working for users, and if not, where is it broken?** This skill answers with a signal plan. It writes the plan and changes no source.

## Procedure

1. **List the journeys.** Name the few things users or callers rely on the system to do. Each becomes a **service level indicator**: a ratio of good events to all events, measured where the user experiences it. Typical indicators are availability, latency at a stated percentile, correctness, and freshness.
2. **Set objectives.** For each indicator, write the target and the window. The gap between the target and perfect is the error budget. A target comes from the user or from measured history; a number with neither source is marked as a proposal.
3. **Walk the failure modes.** For each dependency, queue, store, and background job: how does it fail, and which signal shows it? A failure mode with no signal is a gap.
4. **Read what exists.** Inventory the current logging, metrics, tracing, health endpoints, dashboards, and alert rules from source and configuration. Map them to steps 1 and 3.
5. **Specify the signals.**

   | Signal | Rule |
   | --- | --- |
   | Logs | Structured, one event per line, with a request or trace identifier; errors carry the cause; no secrets, credentials, or personal data |
   | Metrics | Rate, errors, and duration for every request path; utilization, saturation, and errors for every resource; bounded label cardinality |
   | Traces | A span at every process and network boundary, with context propagated across them |
   | Health | Liveness means the process should not be restarted; readiness means it can take traffic now |
   | Alerts | Fire on a user-visible symptom or a burning error budget; each names an owner and a runbook, and each is something a person can act on |
   | Dashboards | One per journey, indicators first, causes below |

6. **Return the plan:** indicators and objectives, the signals to add with their exact names and locations, the alerts with thresholds and runbook stubs, and the gaps ranked by the failure they would hide.

The plan is done when every journey has an indicator, every failure mode from step 3 has a signal or is listed as an accepted gap, and every alert names an owner and an action.

## Boundary

- Adding the instrumentation is a source change and goes to `implementation` with this plan as its criteria.
- Runbook prose is written under `documentation`.
- Changing alert rules or dashboards in a live monitoring system is an external action and needs authorization for that action.
