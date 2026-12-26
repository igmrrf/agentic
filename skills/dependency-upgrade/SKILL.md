---
name: dependency-upgrade
description: "Upgrade, replace, pin, or remove a third-party dependency, runtime, or toolchain version. Use when the user names dependency-upgrade, asks to bump or update packages, or a vulnerability or end-of-life notice names a dependency. A licence question about a dependency belongs to licensing; a change to the project's own schema or API belongs to migration."
---

# Dependency Upgrade

One dependency, or one group that must move together, per change. The **changelog** between the current and target version is the specification; the lockfile is written by the package manager, never by hand.

## Procedure

1. **State the move.** Record the dependency, the current and target versions, and the reason: vulnerability, end of life, a needed feature, or routine currency. Record the direct and transitive versions the lockfile resolves today.
2. **Read the changelog.** Read the release notes and migration guides for every version between current and target, from the project's own source. List each breaking change, deprecation, and changed default that touches this codebase, and find every affected call site by search.
3. **Check the baseline.** Run the test suite and build before changing anything. Record existing failures so they are not blamed on the upgrade.
4. **Upgrade through the package manager.** Change the manifest constraint and let the tool resolve the lockfile. For a jump across several major versions, step through each major and keep every step green.
5. **Adapt the call sites** for each breaking change listed in step 2. Replace a deprecated call the new version warns about when the replacement is direct.
6. **Verify.** Run the full test suite, the type check, and the production build, then start the product on the paths that use the dependency. Compare new warnings with the baseline.
7. **Hand off.** Report versions before and after, including transitive changes, each breaking change and how it was handled, any licence change between versions, and upgrades deferred with the reason.

The upgrade is done when the lockfile resolves the target version, the baseline checks pass on it, and every breaking change from step 2 is handled or explicitly deferred.

## Boundary

- A new licence on the target version goes to `licensing` before the upgrade is handed off.
- A dependency with no changelog, or one whose target version cannot be confirmed as published, is reported as a blocker.
- A security advisory is fixed at the version the advisory names as patched; that version is confirmed from the advisory.
