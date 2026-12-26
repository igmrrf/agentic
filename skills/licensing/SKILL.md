---
name: licensing
description: "Check software licences and attribution: the licences of direct and transitive dependencies and vendored code against how the project is distributed, and the notices the project must ship. Use when the user names licensing, asks whether a dependency or copied code can be used, or asks for a licence inventory or NOTICE file check. Vulnerabilities in dependencies belong to security-audit; changing a dependency belongs to dependency-upgrade."
---

# Licensing

A licence matters at the point of **distribution**: what leaves the organization, in what form, to whom. This skill returns an inventory and the obligations it creates. It is an engineering check, not legal advice: it reports facts and conflicts, and a person decides.

## Procedure

1. **Establish the outbound side.** The project's own licence, and how it reaches others: source, binary, hosted service, internal only, or embedded in a device. Ask when the repository does not say; the answer changes every classification below.
2. **Inventory what is included.** Direct and transitive dependencies from the lockfiles, plus vendored, copied, and generated code, fonts, images, datasets, and models. Use the ecosystem's licence tooling when the project has it; otherwise read package metadata and the licence files themselves.
3. **Record each licence from its source.** Take the identifier from the package's own licence file, at the version in use. A licence that is missing, ambiguous, custom, or different between metadata and file is recorded as **unknown**.
4. **Classify against the distribution** from step 1.

   | Class | Examples | Typical obligation |
   | --- | --- | --- |
   | Permissive | MIT, BSD, Apache-2.0, ISC | Keep the copyright and licence text; Apache-2.0 also keeps NOTICE content and states changes |
   | Weak copyleft | LGPL, MPL-2.0, EPL | Share changes to the licensed component itself; linking terms vary |
   | Strong copyleft | GPL, AGPL | Distribution, or network use under AGPL, can require releasing the combined work's source |
   | Restricted or non-commercial | Source-available, non-commercial, field-of-use terms | Use may be disallowed for this project |
   | Unknown or none | No licence, custom text | No permission is granted by default |

   Mark each entry compatible, incompatible, or needing a human decision. Development-only tools that are not distributed are noted as such.
5. **Check the notices.** Every licence that requires its text, a copyright line, a NOTICE entry, or a statement of changes has it in what ships. Modified vendored files carry their modification notice and source revision.
6. **Return** the inventory, the conflicts, the unknowns, the missing notices with the exact text needed, and the decisions left for a person.

The check is done when every included component has a licence taken from its own source or is listed as unknown, and every obligation is met or reported.

## Boundary

- An unknown licence stays unknown. It is never guessed from the package name, the ecosystem, or a similar project.
- Adding a missing notice file is a document change this skill may make when asked. Replacing or removing a conflicting dependency goes to `dependency-upgrade`.
- Whether a conflict is acceptable is a decision for the project's owner or counsel.
