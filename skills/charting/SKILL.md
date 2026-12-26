---
name: charting
description: Plan an effort too large or too uncertain for one agent session as a persistent map of decision tickets, then resolve one ticket per session until nothing is left to decide. Use when the user names charting or gives an existing map to continue, or when the open decisions of an effort will not fit one session. Decisions that fit one conversation belong to grilling.
---

# Charting

> Adapted by Agentic from Matt Pocock's skills (MIT): storage defaults to repository files, tracker writes need explicit authorization, and the result returns to its caller.

A loose idea has arrived that is too big for one agent session, and the route from here to the **destination** is not visible yet. This skill finds that route. It charts the effort as a **map** and works its **decision tickets** one at a time until the way is clear. A decision ticket is a question whose resolution is a decision. It is not a slice of a build.

## Boundary

This skill plans. It produces decisions, never deliverables.

- It writes only the map, its tickets, and their assets. It changes no production source, runs no release, and makes no commit, branch, or push.
- It never approves a design and never starts delivery. When the map is complete it returns the result to the caller: `codinary` owns implementation, and the `egm-*` skills own architecture documents and design review.
- A request that fits one session needs no map. Use `grilling` for unsettled requirements and `egm-brainstorm` for an unsettled approach.

The pull to start building is the signal that the map has reached its edge. Stop and hand off.

## Storage

The map lives in repository files by default, under `docs/charting/<effort>/`. Read [TRACKER.md](TRACKER.md) for the file layout and for every map operation named below: create, claim, block, find the frontier, and resolve.

An issue tracker may hold the map instead only when the user names the tracker and authorizes issue writes for this effort. Without that authorization, use repository files and say so. A missing tracker tool is reported as blocked, never worked around by writing somewhere the user did not name.

## Refer by name

Every map and ticket has a **name**: its title. In everything the human reads, refer to it by that name, never by a bare number or slug. A row of `03, 04, 07` is illegible. The path or link rides inside the name and never stands in for it.

## The map

The map is an **index**, not a store. A decision lives in exactly one place, its ticket. The map gives the gist and links to it.

```markdown
# <effort name>

## Destination

<what reaching the end of this map looks like: the specification, decision, or change this effort is finding its way to. One or two lines.>

## Notes

<domain; skills every session should consult; standing preferences for this effort>

## Decisions so far

- [<resolved ticket name>](link): <one-line gist of the answer>

## Not yet specified

<in-scope questions that cannot be stated sharply yet>

## Out of scope

- <gist and reason>, linking the closed ticket when one exists
```

Open tickets are not listed in the map. They are found by the frontier query.

## Tickets

Each ticket holds one question, sized to one agent session.

```markdown
## Question

<the decision or investigation this ticket resolves>
```

A session **claims** a ticket before any work, so concurrent sessions skip it. A ticket is **unblocked** when every ticket blocking it is resolved. The **frontier** is every open, unblocked, unclaimed ticket.

The answer is not part of the question. It is recorded on resolution. Assets made while resolving a ticket are linked from it, not pasted in.

### Ticket types

A ticket is either worked with a human or driven by the agent alone. A human-worked ticket resolves only through that live exchange. The agent never answers for the human.

| Type | Worked by | Use when | Resolved by |
| --- | --- | --- | --- |
| `grilling` | Human and agent | A decision needs the human. This is the default. | The `grilling` skill, with `domain-modeling` for terms and durable decisions |
| `approach` | Human and agent | The question is which architectural approach to take | The `egm-brainstorm` skill, invoked on the ticket's question. The answer records the chosen approach and links its concepts brief |
| `research` | Agent alone | A decision waits on a fact from outside the working directory: documentation, a third-party API, a specification | Reading primary sources and writing cited findings to the ticket's research file |
| `prototype` | Human and agent | "How should it look" or "how should it behave" is the question | A cheap, rough artifact to react to, saved under the map's assets and linked from the ticket |
| `task` | Either | Manual work must happen before a decision can be made, such as provisioning access so an API can be judged | Doing the work, or handing the human a precise checklist. The answer records what was done and the facts later tickets depend on |

This skill never compares architectural approaches itself. That comparison belongs to `egm-brainstorm`, so an `approach` ticket invokes it with the ticket's question and the decisions already settled. The human still chooses among the approaches it reports. If `egm-brainstorm` is unavailable, the ticket is blocked.

A prototype is throwaway. It stays inside the map's assets directory and never enters production source paths. Turning a prototype into shipped code is delivery and belongs to `codinary`.

A `task` ticket earns its place by unblocking a decision. It never delivers the destination. A task that needs an external change, such as creating an account or a cloud resource, needs the user's authorization for that specific action.

## Fog

The map is deliberately incomplete. Do not chart what you cannot yet see. Beyond the live tickets lie decisions you can tell are coming but cannot pin down, because they hang on questions still open. Record that view under **Not yet specified**.

The test for ticket or fog is whether you can state the question precisely now, not whether you can answer it now.

- Make a ticket when the question is already sharp, even if it is blocked.
- Leave it under **Not yet specified** when it is not. Do not pre-slice the fog into ticket-sized pieces. One patch may become several tickets, or none.

Resolving a ticket clears the fog ahead of it. Move whatever is now specifiable into new tickets and remove it from **Not yet specified**.

## Out of scope

The destination fixes the scope. Work beyond it is not fog. It goes under **Out of scope** with one line: the gist and the reason. When an existing ticket turns out to sit past the destination, close it and link it from that line. Do not add it to **Decisions so far**, which records the route actually taken. Out-of-scope work returns only if the destination is redrawn, and then as a new effort.

## Chart a map

The user invokes the skill with a loose idea. Charting is one session's work.

1. **Name the destination.** Use `grilling` and `domain-modeling` to pin down what the map is finding its way to. The destination fixes the scope, so settle it first.
2. **Map the frontier.** Interview again, breadth-first: fan out across the whole space and surface the open decisions and the first steps takeable now. If this surfaces no fog and the whole effort fits one session, no map is needed. Stop and ask the user how to proceed.
3. **Create the map** with Destination and Notes filled in, **Decisions so far** empty, and the fog written under **Not yet specified**.
4. **Create the tickets you can state now**, then add blocking edges in a second pass, once every ticket has an identity to refer to.
5. **Start the research tickets.** Where the host can dispatch a fresh subagent, run each `research` ticket in parallel. Otherwise leave them on the frontier and say that parallel research is unavailable.
6. Stop. Charting resolves no human-worked ticket.

## Work through a map

The user invokes the skill with a map, and optionally a ticket.

1. Load the map only: the low-resolution view, not every ticket.
2. Choose the ticket. Use the one the user named, or take the first frontier ticket in order. Claim it before any work.
3. Resolve it as its type directs. Read related and resolved tickets on demand. Consult the skills the map's Notes name.
4. Record the resolution: write the answer on the ticket, mark it resolved, and add one line with a link under **Decisions so far**.
5. Update the map. Add newly surfaced tickets, move specifiable fog into tickets, and rule out of scope any ticket the answer places beyond the destination. If the decision invalidates other tickets, update or close them and say which.

Resolve at most one ticket per session. Research tickets are the exception. Other sessions may be editing the same map, so re-read a ticket before claiming it.

## Completion

The map is complete when no open ticket remains and **Not yet specified** is empty. Report the destination reached, the decisions by name, and the items ruled out of scope, then name the next stage. These are consecutive stages with different owners, not alternatives: `egm-draft` writes the design when the destination needs a reviewable specification, and `codinary` implements once any required design is approved. An effort that needs no design document goes to `codinary` directly.

A map with open tickets is not complete. Report it as in progress, with the frontier by name. A ticket that cannot be resolved because a human, tool, source, or authorization is missing is reported as blocked, with the missing prerequisite named.
