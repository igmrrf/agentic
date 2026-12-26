# Map storage and operations

> Adapted by Agentic from Matt Pocock's skills (MIT).

A decision map needs six operations: create the map, create a ticket, block a ticket, find the frontier, claim a ticket, and resolve a ticket. This file defines them for repository files, which is the default, and for an issue tracker the user has authorized.

## Repository files (default)

Use this layout unless the repository already keeps planning notes somewhere else. In that case follow the existing convention and state the location.

```text
docs/decision-maps/<effort>/
  map.md
  tickets/NN-<slug>.md
  research/NN-<slug>.md
  assets/
```

`<effort>` is a short lowercase slug for the effort. Tickets are numbered from `01` in creation order. One file per ticket, never a combined file.

### Ticket file

```markdown
# <ticket name>

Type: grilling
Status: open
Blocked by: 02, 05

## Question

<the decision or investigation this ticket resolves>

## Answer

<written on resolution>
```

`Type` is one of `grilling`, `approach`, `research`, `prototype`, `task`. `Status` is one of `open`, `claimed`, `resolved`, `out-of-scope`. Omit `Blocked by` when nothing blocks the ticket.

### Operations

| Operation | Action |
| --- | --- |
| Create the map | Write `map.md` with the map body from the skill. |
| Create a ticket | Write `tickets/NN-<slug>.md` with `Status: open` and the question. |
| Block | Add the blocking ticket numbers to the `Blocked by` line. Do this in a second pass, after every ticket in the batch has a number. |
| Find the frontier | List the tickets with `Status: open` whose `Blocked by` tickets are all `resolved`. Lowest number first. |
| Claim | Set `Status: claimed` and save before any other work. Re-read the file first; if it is already claimed, take the next frontier ticket. |
| Resolve | Write the answer under `## Answer`, set `Status: resolved`, then add one line with a relative link under **Decisions so far** in `map.md`. |
| Rule out of scope | Set `Status: out-of-scope`, then add one line with the reason under **Out of scope** in `map.md`. |

Research findings go in `research/NN-<slug>.md` with the same number as their ticket. Cite the primary source for every claim. The ticket's answer gives the conclusion and links the findings file.

Prototype artifacts go under `assets/` and are linked from the ticket.

The skill writes these files and does not commit them. Committing is the user's decision.

## Issue tracker (authorized only)

Use a tracker only when the user names it and authorizes issue writes for this effort. Before the first write, confirm which repository or project receives the issues. In a fork, a tracker tool may default to the upstream parent; check the target and confirm it with the user if it is not their own.

| Operation | Tracker equivalent |
| --- | --- |
| Create the map | One issue holding the map body, labelled `decision-map:map`. |
| Create a ticket | A child issue of the map, labelled `decision-map:<type>`. Where the tracker has no parent and child relation, list the child in the map body and put `Part of <map>` at the top of the child. |
| Block | The tracker's native dependency relation, so the frontier is visible in the tracker's own interface. Fall back to a `Blocked by:` line at the top of the body only when the tracker has none. |
| Find the frontier | The map's open children with no open blocker and no assignee, in map order. |
| Claim | Assign the ticket to the person driving the map. This is the session's first write. |
| Resolve | Post the answer as a comment, close the issue, then add one line with a link under **Decisions so far** in the map issue. |
| Rule out of scope | Close the issue, then add one line with the reason under **Out of scope** in the map issue. |

Map and ticket issues carry only `decision-map:` labels. They are decisions, not implementation work, so they never take a triage or ready-for-implementation label.

Research findings and prototype artifacts still live in repository files under `docs/decision-maps/<effort>/` and are linked from the issue. The skill pushes no branch and opens no pull request.

If the authorized tracker tool is missing, unauthenticated, or lacks a required operation, report the operation as blocked. Do not switch storage silently part-way through an effort.
