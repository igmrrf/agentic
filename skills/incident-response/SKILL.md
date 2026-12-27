---
name: incident-response
description: "Run a production incident from first report to postmortem: declare, assess impact, mitigate, communicate, and record. Use when the user names incident-response, reports an outage, degradation, data loss, or security event in a live system, or asks for a postmortem. A defect outside production, or the root cause once service is restored, belongs to diagnosing-bugs."
---

# Incident Response

During an incident the goal is to **restore service**, not to understand it. Mitigate first with the most reversible action available; the cause is found afterwards. This skill keeps the incident record and proposes actions. A person authorizes every change to a live system.

## Procedure

1. **Declare.** Open the incident record with the start time, who reported it, and who is in command. One person commands; everyone else acts through them. For severity 1 and 2, name a second person to own communication, so the commander is not also writing updates.
2. **Assess impact.** State what users cannot do, how many are affected, since when, and whether data is being lost or exposed. Assign a severity from the organization's own scale, or the one below.

   | Severity | Meaning |
   | --- | --- |
   | 1 | Core function down for most users, data loss, or a security breach in progress |
   | 2 | Major function degraded, or a core function down for some users |
   | 3 | Minor function affected; a workaround exists |

3. **Stabilize.** Find what changed most recently: deployments, configuration, flags, dependencies, traffic, certificates, quotas. Propose mitigations in order of reversibility: turn a flag off, roll back the last change, shift traffic, scale, shed load. For each, state the expected effect, the risk, and how to undo it. Preserve logs and state needed later before an action destroys them.
4. **Act with authorization.** Each mitigation is performed by the person in command, or by the agent only after that person authorizes that specific action. Record the time, the action, and the observed effect. An action with no observed effect within its expected time is reverted before the next is tried.
5. **Communicate.** Send updates at a fixed interval set by severity, even when nothing has changed. Use the organization's intervals, or these: severity 1 every 30 minutes, severity 2 every hour, severity 3 at each change of state. Each update carries the same fields:

   ```text
   state: investigating | identified | mitigating | monitoring | resolved
   impact: <what users cannot do, how many, since when>
   actions: <what is being done now>
   next update: <time>
   ```

   Words meant for customers are drafted for a person to send.
6. **Close.** The incident ends when the impact stated in step 2 is gone and the signals that showed it have stayed normal. Record the end time and the temporary measures still in place.
7. **Hand over the cause.** Pass the preserved evidence and timeline to `diagnosing-bugs`.
8. **Write the postmortem** within days, blameless: summary, impact with numbers, timeline, root cause and contributing factors, what went well, what slowed detection or recovery, and actions each with one owner and a date.

The response is done when service is restored and recorded, and the postmortem has an owner for every action.

## Boundary

- A suspected security incident follows the organization's security process first: contain, preserve evidence, and involve the named security owner before any cleanup.
- Credentials exposed during an incident are rotated by their owner. The agent never prints or stores them.
- Permanent fixes are scheduled through normal delivery. An incident authorizes mitigation only.
