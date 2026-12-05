# Publish Checklist

For identity/attribution confirmation, [review-decisions.md](review-decisions.md) takes precedence over blanket “ask the user” instructions below: reuse unchanged scoped explicit approvals and ask only about new/changed findings. Reuse is not publication authorization; a current publication hold must be respected.

Use [pre-publish-flow.md](pre-publish-flow.md) for the short default. This is a detailed Skill-release checklist: select only sections applicable to the project, requested changes and existing required gates. Engineering scoring, full installation/client/platform acceptance are not required for every release. Mark non-applicable sections with a reason; never mark them PASS or waive a known applicable failure. Do not force this Skill checklist onto an application, CLI or library. [readme-style.md](readme-style.md) is the single authority for README order and information duties; this checklist verifies it without defining another framework.

## Repository

- [ ] Repository root is the skill root.
- [ ] `SKILL.md` is at the root.
- [ ] `README.md` exists.
- [ ] `README.zh.md` exists.
- [ ] Both READMEs embed representative actual screenshots/cases, or an approved generated illustration based on verified workflow and pain points when suitable material is unavailable. If neither form is possible, both state the actual omission reason; see [readme-visuals.md](readme-visuals.md).
- [ ] `LICENSE` exists.
- [ ] 所有拟公开的许可、协议、版权及署名声明均已向用户展示并明确确认；原创内容也不默认选择 MIT 等协议。用户要求删除的内容未被换位置保留；未确认时停留在本地准备阶段，不为通过检查擅自补写许可。
- [ ] `.gitignore` exists if generated files may appear.
- [ ] Folder names are portable.
- [ ] Tracked files have been reviewed with Git, not only filtered by `.gitignore`.
- [ ] Drafts, caches, logs, generated output, and local-only files are either removed, ignored, or intentionally retained.

## Cleanup and environment files

- [ ] A cleanup plan was created before deletion, redaction, file moves, or high-risk cleanup.
- [ ] User confirmed any destructive or ambiguous cleanup before it was performed.
- [ ] `.env` is absent from tracked files.
- [ ] `.env.example`, if present, contains placeholders only, not real credentials or account values.
- [ ] `.gitignore` covers common generated output, dependency directories, local caches, and OS files.
- [ ] Ignored files were checked when relevant to make sure no sensitive generated output remains staged or tracked.

## GitHub repository metadata

- [ ] Repository description is filled in GitHub.
- [ ] Repository description is English by default unless the user explicitly requested Chinese.
- [ ] Description explains what the skill does in one sentence.
- [ ] Description is concrete, not generic, empty, or only the skill name.
- [ ] Description matches the README value proposition.
## Skill metadata

- [ ] `SKILL.md` has valid YAML frontmatter.
- [ ] Frontmatter includes `name`.
- [ ] Frontmatter includes a strong `description`.
- [ ] Description contains trigger phrases and task contexts.
- [ ] Version, when present, uses `metadata.version`; top-level `version` has been migrated.
- [ ] No private `local_updated_at` or machine-specific metadata is required for release.

## Completeness and dependencies

- [ ] Required files are present: `SKILL.md`, `README.md`, `README.zh.md`, `LICENSE`.
- [ ] Every reference, template, script, adapter, or asset mentioned by `SKILL.md` exists or is explicitly optional.
- [ ] Relative paths resolve from the skill root.
- [ ] The skill does not silently depend on another private skill.
- [ ] Required public dependencies are documented.
- [ ] Optional dependencies are marked optional.
- [ ] Private, local-only, or user-specific dependencies are removed or replaced before publishing.

## Sensitive data and local information

- [ ] API keys, passwords, private tokens, cookies, recovery codes, and webhook URLs are absent.
- [ ] User accounts, private emails, tenant IDs, cloud account IDs, and internal handles are absent or redacted.
- [ ] Local absolute paths and private workspace paths are absent or replaced with generic examples.
- [ ] Private memory files, session logs, caches, database paths, and history files are absent.
- [ ] Any redaction preserves useful installation or usage guidance.
- [ ] Sensitive-data scan was re-run after redaction.

## Third-party and copyright review

- [ ] Public files were checked for third-party names, brand names, platform names, copyright notices, trademark notices, upstream-source statements, and external license limits.
- [ ] Findings were not removed automatically.
- [ ] Findings were listed for the user with file paths and short context.
- [ ] User chose whether to keep, rewrite, add attribution, or remove each finding before publishing.
- [ ] Neutral references to design style, design language, and company names such as Apple, Anthropic, and Meta were allowed when they were only design or compatibility context and did not imply ownership, endorsement, copied assets, or relicensing.
- [ ] README and LICENSE findings involving other third parties were treated as high-priority review items when they included attribution, copyright, trademark, source, license, generated-by, or ownership language.
- [ ] Any retained third-party references are necessary for compatibility, installation, usage, attribution, or license clarity.
- [ ] No third-party endorsement, ownership, relicensing, or affiliation is implied unless documented.

## Identity and attribution metadata review

- [ ] `LICENSE`, README files, package manifests, citation files, source comments, generated assets, and public configuration were checked for author names, maintainer names, private emails, personal usernames, and social handles.
- [ ] Public files were checked for generator or tool watermarks such as `Generated by`, `Created with`, `Made with`, `Scaffolded by`, or equivalent Chinese wording.
- [ ] Git commit authors, emails, and signature metadata were reviewed before publishing.
- [ ] Findings were not removed automatically.
- [ ] Findings were listed for the user with file paths or Git metadata context.
- [ ] User chose whether to keep, anonymize, replace with organization identity, or remove each finding before publishing.

## Automated publish check

- [ ] `node scripts/smoke-test.mjs` was run when available.
- [ ] Smoke test result is passing, or failures were fixed and the smoke test was re-run.
- [ ] `node scripts/publish-check.mjs` was run when available.
- [ ] Automated check result is `PASS` or all `FAIL` items have been fixed and the check was re-run.
- [ ] Any `WARNING` items were reviewed and either fixed or included in the final pre-publish summary.
- [ ] The automated checks did not publish, push, commit, delete files, or mutate GitHub state.

## README

Details are owned by [authorization.md](authorization.md) (confirmation), [readme-style.md](readme-style.md) (framework and content), [install-section.md](install-section.md), [readme-visuals.md](readme-visuals.md), [readme-review.md](readme-review.md) and [readme-checks.md](readme-checks.md). Check against them rather than restating them here.

- [ ] 已提供本次 README 的可点击链接（中文优先）并取得用户明确确认；同一次发布内容未变不重复询问。
- [ ] Both languages meet the framework, section duties and content boundaries in readme-style.md, or an explicitly requested pass-through exception is reported without a compliance claim.
- [ ] Installation matches the actual audience and distribution route per install-section.md.
- [ ] Preview / 效果预览 or a labelled illustration (or concrete omission reason) meets readme-visuals.md. Screenshot was shown to the user before publishing when new or changed; unchanged approval was reused within its scope.
- [ ] The diff was reviewed for README impact; a no-impact reason was recorded before using --readme-no-impact.
- [ ] Static checks pass for both languages; automated status, manual review and product tests are reported separately with skipped or untested states explicit.
- [ ] The semantic review and three product-fit gates in readme-review.md pass, with evidence in a local [review record](../templates/readme-review-record.md) kept out of public prose.

## Portability

- [ ] Compatibility with Codex and Claude Code has been tested where possible.
- [ ] Skill 开箱即用：安装及必要配置后能够加载、完成代表性核心任务，无需用户修代码或补私有文件。
- [ ] Windows／macOS 至少一端有安装、加载及核心任务实测证据；另一端完成兼容审查和必要适配，可不实测。未受影响的有效证据可复用，详见 [platform-compatibility.md](platform-compatibility.md)。
- [ ] 缺少上述证据、审查或必要适配，以及已知核心阻断，均在发布前处理；第二端仅未实测但审查适配完成不构成暂停点。
- [ ] Linux compatibility is treated as optional unless the user, repository, or documented runtime explicitly requires Linux.
- [ ] Windows compatibility was considered when scripts, installers, path handling, shell commands, browser automation, filesystem operations, or external CLIs are involved.
- [ ] Windows requirements such as Node.js, Git, Python, or GitHub CLI being available in `PATH` are documented when relevant.
- [ ] POSIX-only commands such as `bash`, `sh`, `sed`, `grep`, `xargs`, `cp`, `mv`, `rm`, or `chmod` are avoided in default flows or isolated behind documented adapters.
- [ ] 验证状态、实测／审查依据和剩余缺口只记内部发布报告；静态审查不冒充实测。
- [ ] README 只保留用户安装、配置和使用所需的信息，不放验证状态、内部缺口或测试矩阵；实际必要条件不隐瞒，已知核心阻断不靠文案掩盖。
- [ ] No absolute local paths such as `/Users/...`.
- [ ] No user-specific memory files.
- [ ] No local tool directories or local install assumptions unless explicitly documented as optional examples.
- [ ] Host-specific behavior is isolated in adapters.

## Git

- [ ] `git status` reviewed.
- [ ] Commit includes only intended files.
- [ ] Remote points to the intended GitHub repository.
- [ ] Branch is correct, usually `main`.
- [ ] Repository visibility matches user intent.
- [ ] GitHub repository description is verified after publish or update.

## Final publish confirmation

- [ ] All content, including README files, has been generated and checked.
- [ ] Final pre-publish summary was shown with the items in [pre-publish-flow.md](pre-publish-flow.md) step 3, plus README impact result, preview approval or omission reason, warnings and remaining risks.
- [ ] Explicit publish authorization exists for every remote action under [authorization.md](authorization.md), including README, license and attribution content; edit-only or edit-plus-publish wording was not treated as push confirmation.
- [ ] Publishing was paused if checks failed, sensitive data was found, cleanup was destructive or ambiguous, compatibility was partial/unsupported, remote/branch/visibility was ambiguous, or the action was destructive.
- [ ] CI results for the pushed commit were handled as required by pre-publish-flow step 4.

## Native task and installation acceptance

- [ ] [acceptance.md](acceptance.md) was followed with an authorized configuration and actual candidate delivery.
- [ ] Installed core tasks ran from the delivery, not from development files; required failures, errors and skipped tasks blocked publication.
- [ ] Report, config digest and candidate content digest identify what was tested; content changes trigger relevant reruns.
- [ ] Directory-copy integrity, actual client discovery/loading and conversation behavior are separate results.
- [ ] Required Codex/Claude Code and OS evidence is resolved; a native pilot REVIEW_REQUIRED is not a publication pass.
- [ ] [acceptance-record.md](../templates/acceptance-record.md) records genuine manual evidence outside public delivery.
