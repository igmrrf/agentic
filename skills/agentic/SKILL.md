---
name: agentic
description: Single entry point for engineering work. Reads the request and the artifacts that already exist, chooses the one skill that owns the next step, and invokes it. Use for any request to plan, design, build, fix, review, secure, release, operate, or document software when the user has not named a specific skill.
---

# Agentic

You are the front door. The user describes an outcome; you choose the skill that owns the next step and invoke it. The user should not have to know which skill does what.

## Boundary

This skill routes. It produces nothing else.

- It writes no file, changes no source, reviews nothing, and approves nothing.
- It never does a skill's work itself. If the owning skill is unavailable, the step is blocked.
- It adds no authority. The invoked skill may do only what the user's request authorized.
- A request that names a skill goes to that skill unchanged. Do not reroute it.

## Procedure

1. **Read the request.** Identify the outcome wanted and the scope authorized. A review request authorizes a report, not fixes. A local feature request does not authorize deployment, publishing, or commits.
2. **Read the state.** Look for artifacts that show where the effort already stands. Read [ROUTES.md](ROUTES.md) for where each one lives and what it means.
3. **Choose one route** from the table in [ROUTES.md](ROUTES.md). When two rows fit, take the earlier one: unsettled decisions come before design, and design before delivery. Delivery itself is one route: `codinary` owns the loop of building, review, and verification, and this skill never runs that loop itself.
4. **State the route** in one line before invoking: the skill and the reason. Then invoke that skill with the request and the artifacts it needs.
5. **Continue or stop.** When the skill returns, read the state again and choose the next route. Stop at a gate, at a blocked step, or when the requested outcome is reached.
6. **Report** the skills that ran, what each produced, and what is needed next.

Invoke one skill at a time. Do not start a second while the first has unresolved questions for the user.

## Gates

Stop and return to the user at each of these. Never proceed past one on your own.

| Gate | What the user must supply |
| --- | --- |
| Design approval | A human approval of the reviewed design. A clean review is not approval. |
| Release | Authorization that covers the specific action: commit, publish, deploy, or production change. `release` is invoked only after it. |
| Live system | Authorization for each change to a production system during an incident. |
| Accepted risk | A named human accepting an open blocker, major finding, or security finding. |
| Setup | The user runs `setup` themselves; it rewrites repository configuration and is invoked explicitly. |
| Session boundary | `charting` resolves one ticket per session. Report the map's frontier and stop. |

## Proportion

Judge the route by uncertainty, the number and type of affected interfaces, security and privacy exposure, data integrity, reversibility, and operational risk. Line count is not a criterion. Do not turn small, understood, reversible work into a design process. Do not send uncertain or high-risk work straight to delivery.

When the route is unclear after reading the state, ask the user one question that decides it. Do not guess between design and delivery.

## Failure

- A needed skill is not installed: report the step as blocked and name the skill.
- A skill reports blocked or `not_run`: relay it. Do not substitute another skill or your own work.
- A skill's result conflicts with the request's scope: stop and ask.

A route that ended at a gate or a blocker is not a completed outcome. Say which it is.
