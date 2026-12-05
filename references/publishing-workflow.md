# Detailed Skill Publishing Procedures

Conditional reference: use `pre-publish-flow.md` for the short default and subprocess triggers, and read only the relevant sections below. This is not an every-release action chain. General projects retain their own conventions.

## Core rule

The user's preferred structure is:

```text
one skill = one GitHub repository
```

The repository root is the skill root. Do not create a `skills/<name>/` wrapper unless the user explicitly asks for a collection repository.

## Authorization

Follow `references/authorization.md` for request modes, license and README confirmation, exact scope and push/Release separation. Follow `references/review-decisions.md` before asking about identity, attribution or Git-history metadata.

## Release surface normalization rule

Any skill published through GitHub Publisher is a publisher-managed release by default. Before publishing, normalize the public release surface:

```text
README.md      English, GitHub default
README.zh.md   Chinese
GitHub description: English by default
```

Old projects may still have the legacy layout:

```text
README.md      Chinese
README.en.md   English
```

Do not silently keep this layout during a publisher-managed release. Migrate it by default before publishing.

Only keep the legacy layout when the user explicitly says to preserve the old README, not migrate README, or publish the current files as-is. In that pass-through case, report the legacy layout as a warning and run:

```bash
node scripts/publish-check.mjs --allow-legacy-readme
```

## Detailed procedures when selected

```text
Default: Request/diff -> Relevant checks -> Account and exact-scope summary -> Explicit confirmation -> Approved remote actions -> Verify
Optional procedures below: select only for a concrete need; return to the default flow when done.
```

1. Inspect the local skill files and current git state. Before drafting, follow `references/readme-review.md` to establish an internal product brief and main/supporting task map, then establish current file/line evidence, resolve consequential gaps and reuse approved facts. Create a local record from `templates/readme-review-record.md`; never copy it into public README prose. Freeze any stage-specific comparison rubric and preserve before outputs before modification.
2. Normalize to single-skill repository structure.
3. Add a visual in both READMEs following `references/readme-visuals.md` and the Visual capture workflow in `references/readme-style.md`. Show a new or changed image to the user before publishing.
4. Write or update `README.md`, `README.zh.md`, `LICENSE` and `.gitignore` when useful.
   - `references/readme-style.md` is the single authority for section order, content duties and content boundaries; `references/install-section.md` for installation. Templates must follow them.
   - Review the current diff for README impact. Update both languages when current product facts changed; otherwise record the reason and run the check with `--readme-no-impact`.
   - Do not blindly overwrite old READMEs. Unless the user asked to preserve one as-is, upgrade missing key modules, including a stale clone-and-copy installation section.
   - Before semantic acceptance, complete the walkthrough and three product-fit gates in `references/readme-review.md`. Never invent author details, components or examples.
5. Draft GitHub repository metadata locally, especially the repository description; apply remote metadata only after scope confirmation.
   - Use an English repository description by default unless the user explicitly requests Chinese or a China-facing repository.
   - The description should match the first-screen value proposition in `README.md`.
6. Create a pre-publish cleanup plan for drafts, caches, logs, generated output, and local-only files.
   - Do not automatically delete or move files when the action is destructive or ambiguous.
   - Ask the user before deletion, redaction, file moves, or any high-risk cleanup.
   - Use `.gitignore` as prevention, but also check tracked files with Git because `.gitignore` does not protect files already committed.
7. Run the project's required and affected native checks. Publisher's smoke is a self-check for changes to Publisher itself, not an automatic test for target projects.
   - Prefer `node scripts/smoke-test.mjs` from the skill repository when available.
   - Use the smoke test to verify the skill's own required files, references, templates, language switch style, and publish-check script.
8. Run `node scripts/publish-check.mjs` when available; options and coverage are in `references/readme-checks.md`. It only reports. Treat `FAIL` as a hard stop until fixed; a PASS does not certify reader understanding or bilingual factual parity.
9. Run completeness, dependency, sensitive-data, portability and security checks using `references/skill-completeness.md` and `references/security-checklist.md`. Redact sensitive or local-only content. For third-party and identity findings, compare confirmed decisions first, never remove content automatically, and ask only about unmatched or changed ones (`references/review-decisions.md`). Neutral design or compatibility references to company names are allowed when they imply no ownership, endorsement, copied assets or relicensing.
10. Apply references/pre-publish-flow.md and references/platform-compatibility.md: published Skills must be usable after documented installation/setup, with Windows/macOS at least one actually tested for installation, loading and core tasks, and the other reviewed and adapted as needed. Reuse valid unaffected evidence; select deeper review only for affected behavior/claims or an explicit requirement. Keep verification status in internal reports; README contains only useful installation, configuration and usage information.
   - Select declared/affected clients; Codex and Claude Code are available review targets, not an automatic matrix for every release.
   - Select declared/affected operating systems. Platform-sensitive changes require relevant evidence; an unchanged documentation-only release does not require a new OS matrix.
   - Linux compatibility is optional. Test or review it when it is easy or relevant, but do not treat missing Linux validation as a release blocker by default.
   - If a required selected platform cannot be verified, disclose the untested claim and resolve that release requirement before publication; never invent support.
   - If a selected required platform is incompatible or partial, tell the user and resolve its support claim or obtain the explicit compatibility decision before publishing.
11. Present the final pre-publish summary after content is generated and checked, with the items and confirmations required by `references/pre-publish-flow.md` step 3 and `references/authorization.md`. Add README status, preview paths or the concrete omission reason (including the checker's readmeVisuals for both languages), security, completeness, dependency and compatibility results, GitHub metadata, warnings and remaining risks. State unresolved acceptance or client scope explicitly.
12. Prepare local commits as authorized; create repositories, push, sync or update GitHub metadata only after explicit confirmation of the final scope under `references/authorization.md`. A Release requires its own listed action, tag and target commit.
13. Create the GitHub repository or push to the existing remote.
14. Verify URL, branch, remote, repository description, and clean working tree. When the push triggers CI, apply the result requirement in `references/pre-publish-flow.md` before reporting completion.

## Native acceptance pilot

This is an optional subprocess selected under `references/pre-publish-flow.md`, not a default on every release. Use `references/acceptance.md` for the dependency-free local acceptance workflow when triggered. After explicit execution authorization, review `evals/acceptance.json`, build its candidate directory and run `node scripts/acceptance.mjs`. Core tasks execute from the fresh installed files; logs and outputs stay outside them. Tests distinguish installed checker behavior and deterministic policy regression from real Agent behavior. Client loading and inspect/edit/publish-pause conversations remain mandatory manual checks; do not report them as passed from script tests. Exit 1 blocks; exit 2 requires review. Record real evidence in `templates/acceptance-record.md` outside the public delivery. Do not publish when mandatory acceptance remains unresolved.

`evals/publisher-tasks.mjs`, `scripts/authorization.mjs`, `scripts/authorization.test.mjs` and `scripts/acceptance.test.mjs` provide the native pilot cases and regression model. None of them authorize or execute remote operations. No external evaluation tools or Skills are required. The pilot tests a candidate-directory installation only; a GitHub/archive/plugin install needs its actual route validated before support claims.

## Required references

Read only what is needed:

- `references/repo-structure.md` for repository layout rules.
- `references/authorization.md` for request modes, exact scope confirmation and push/Release separation.
- `references/acceptance.md` for native task acceptance, fresh installation and evidence limits.
- `references/pre-publish-flow.md` for the full publish flow and confirmation gates.
- `references/readme-style.md` for the bilingual README style.
- `references/readme-review.md` for evidence preparation, missing facts, semantic acceptance and fair comparisons.
- `references/readme-checks.md` for static checker coverage, audience selection, report states and regression limits.
- `examples/readme-visual/publisher-capability.md` for an approved illustration case, reusable layout practices and the boundary between general guidance and this product's specific choices.
- `templates/readme-review-record.md` for a local internal review record, never public README text.
- `references/install-section.md` for skill installation instructions that README files should include.
- `references/skill-completeness.md` before public release.
- `references/platform-compatibility.md` before public release.
- `references/publish-checklist.md` before publishing.
- `references/security-checklist.md` before public release.
- `references/github-workflow.md` for first-time GitHub publishing.
- `references/update-workflow.md` for later updates.

## Scripts

Optional helper scripts:

```bash
node scripts/smoke-test.mjs
node scripts/publish-check.mjs
node scripts/se-quality.mjs
node scripts/acceptance.mjs
```

The smoke test script is a local quality gate. It verifies that this skill's own files, references, templates, and publish-check script are coherent.

The publish check is a reporting gate only: it never publishes, pushes, commits, deletes or mutates GitHub state. Its engineering score is not a README reader-quality score. The smoke test checks this Skill's own files. `se-quality` is optional, only when engineering assessment is selected and after `publish-check` passes.

## Templates

Use these as starting points, not rigid boilerplate:

- `templates/README.md`
- `templates/README.zh.md`
- `templates/README.practical-tool.md`
- `templates/README.practical-tool.zh.md`
- `templates/README.hero.md`
- `templates/README.hero.zh.md`
- `templates/LICENSE-MIT`
- `templates/gitignore`
- `templates/acceptance-record.md`

Use `templates/README.md` and `templates/README.zh.md` as the default Standard starting points. `README.md` is English by default for GitHub's repository homepage, and `README.zh.md` is the Chinese switch page. All six variants must follow `references/readme-style.md`, including the same ten-section order, two-column features, complete first-use path, actual components and approved author information. If a template differs, follow the authoritative standard and record the template mismatch for repair.

Use `templates/README.practical-tool.md` and `templates/README.practical-tool.zh.md` for practical utilities needing richer scenarios, rule categories or before/after examples. Fit them inside the same framework; link long manuals and maintenance documents from Repository Structure. Hero changes the opening presentation, not section order or compatibility evidence.

The README templates intentionally omit a limitations section by default.
Use a license only after explicit user confirmation under `references/authorization.md`; do not default to MIT.

## Safety boundaries

- Do not ask the user to paste GitHub tokens.
- Prefer `gh auth login` browser/device authorization.
- Check for secrets, personal paths, local-only assumptions, and unsafe scripts before public release.
- Do not publish private or user-specific memory files.
- Do not force push unless the user explicitly requests it and understands the impact.
