# Resolving a merge or rebase conflict

A conflict is two settled changes meeting in one place. Resolving it writes source, so it follows the rules of the build branch: the result must keep the behavior both sides intended, and it is proven by the same checks.

1. **Read the state.** Identify the operation in progress (merge, rebase, cherry-pick, revert), the two sides, and every conflicted path. Read the commits on each side that touched those paths, so each side's intent is known and not guessed from the markers.
2. **Resolve by intent.** For each hunk, write the result that carries both intentions. Taking one side whole is correct only when the other side's change is already contained in it or was deliberately superseded; say which. Never delete a side's change to make the markers go away.
3. **Regenerate, don't hand-merge, generated files.** Lockfiles, generated code, snapshots, and build output are produced again by the tool that owns them, after the source they derive from is resolved.
4. **Look past the markers.** A clean textual merge can still break: a renamed symbol used by the other side, a changed signature, a moved file, two migrations with the same number. Search for uses of anything either side renamed, moved, or removed.
5. **Run the checks.** Build, then run the tests covering both sides' changes and the repository's gates. A resolution is a claim until they pass on the resolved source.
6. **Stop where it is not yours to decide.** When the two sides want incompatible behavior, the conflict is a requirements question: report both intentions and return to the caller. Aborting the operation is a valid outcome when the caller chooses it; leave the tree as it was found.
7. **Hand off.** Report each conflicted path, how it was resolved and why, anything regenerated, and the check results. Staging, the concluding commit, continuing the rebase, and any push belong to `release` and need the authorization it requires.
