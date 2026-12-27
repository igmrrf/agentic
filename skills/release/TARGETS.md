# Release targets

What "released" means changes with the kind of software. Read the row that matches, and discover the project's actual commands from its manifests, CI, and runbooks.

| Software | Artifact | Rollout | Smoke check | Rollback |
| --- | --- | --- | --- | --- |
| Library or SDK | Versioned package on a registry | Publish; a pre-release tag first when the change is breaking | Install the published version into a clean project and import it | Publish a fixed version; deprecate or yank the bad one. A published version number is never reused |
| Service or API | Image or bundle at an immutable tag | Staging, then production by canary or rolling replace; database changes follow `migration` order | Health and readiness endpoints, one real request per changed route, error rate against baseline | Redeploy the previous tag; turn the feature flag off |
| Web application | Static build or server bundle | Preview deployment, then promotion | Load the changed routes in a browser; check console and network for errors | Promote the previous deployment |
| Mobile application | Signed store build | Internal track, then staged rollout by percentage | Install from the store track on a real device; open the changed flow | Halt the staged rollout; ship a fixed build. An installed build cannot be recalled |
| Desktop application | Signed, notarized installer or update package | Update channel: beta, then stable | Install on a clean machine; run the auto-update path from the previous version | Withdraw the update from the channel; publish a fixed version |
| CLI tool | Binaries per platform, package-manager formula | Publish the release and its checksums; update the formula | Install by the documented command on each platform; run `--version` and one real command | Republish the previous version as latest |
| Infrastructure | Reviewed plan against live state | Apply per environment, lowest first | The plan shows only intended changes; resources report healthy after apply | Apply the previous configuration. A destroyed stateful resource is restored from backup |
| Embedded or firmware | Signed image for a hardware revision | Bench device, a small fleet group, then staged over-the-air | Boot, version report, and the changed function on real hardware | The retained previous image slot. A device with no fallback slot needs physical recovery |
| Data pipeline or model | Versioned job, dataset, or model artifact | Shadow or backfill run beside the current one, then switch | Row counts, schema, and quality checks against the previous output | Repoint consumers to the previous output version |

Where a Rollback cell says something cannot be undone (a version number never reused, an installed build that cannot be recalled, a device with no fallback slot), that step is **irreversible**: name it in the plan and confirm it with the user immediately before it runs.
