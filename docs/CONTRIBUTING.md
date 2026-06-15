# Contributing to Open Car

Thank you for your interest in Open Car. The project is **community-driven**, and every
contribution — code, documentation, datasets, design, or review — helps build the open
operating layer for the future of mobility.

> Open Car is in its **foundational stage**. Early contributions have a disproportionate
> impact on the direction of the project.

## Ways to Contribute

- **Documentation** — improve clarity, fix errors, expand the `docs/` suite.
- **Design & RFCs** — propose architecture and module designs before implementation.
- **Code** — implement Planned modules once their design is agreed.
- **Datasets** — contribute open, well-documented datasets and tooling.
- **Review** — review pull requests and RFCs.
- **Ideas** — open issues to discuss direction, use cases, and priorities.

## Branch Strategy

We use a trunk-based workflow with short-lived feature branches.

- `main` — always releasable; protected. No direct pushes.
- **Feature branches** — branch from `main`, named descriptively:
  - `feat/<area>-<short-description>` — new functionality
  - `fix/<area>-<short-description>` — bug fixes
  - `docs/<short-description>` — documentation
  - `refactor/<area>-<short-description>` — internal changes
  - `exp/<short-description>` — experimental / research spikes

Keep branches focused and short-lived; rebase on `main` before opening a PR.

## Pull Request Process

1. **Open or reference an issue** describing the problem or proposal.
2. **For significant changes, open an RFC first** (see below) and reach agreement before
   implementing.
3. **Create a feature branch** from `main`.
4. **Make focused commits** with clear, imperative messages
   (e.g., `Add Vehicle Passport schema draft`).
5. **Keep the build green** — ensure tests, linters, and docs checks pass.
6. **Open a Pull Request** that:
   - links the relevant issue/RFC,
   - describes *what* changed and *why*,
   - labels capabilities honestly (Current State / Planned / Experimental),
   - includes tests and documentation for new behavior.
7. **Request review.** At least one maintainer approval is required to merge.
8. **Squash or rebase** as requested; maintain a clean history.

### RFCs (Requests for Comments)

Significant or architecturally meaningful changes start as an RFC in `community/` (or
`docs/rfcs/`). An RFC describes motivation, design, alternatives, and impact, and is
discussed openly before implementation begins.

## Coding Standards

- **Clarity first** — write code that reads like the surrounding code; match existing
  naming, structure, and idioms.
- **Modularity & interoperability** — respect layer boundaries (see
  [`ARCHITECTURE.md`](ARCHITECTURE.md)); communicate through defined interfaces.
- **Safety by design** — isolate safety-critical paths; never enable physical actuation
  by default.
- **Tests** — include unit/integration tests for new behavior; prefer reproducible,
  simulation-first validation for autonomy work.
- **Small, focused changes** — easier to review, safer to merge.
- **Per-language style** — follow the formatter/linter configured for each module;
  do not hand-format around tooling.

## Documentation Standards

- **Honest labeling** — always distinguish **Current State**, **Planned**, and
  **Experimental**. Never document a feature as existing if it does not.
- **International audience** — write in clear, professional English; avoid marketing
  language and unexplained jargon (link to [`GLOSSARY.md`](GLOSSARY.md)).
- **Keep docs with code** — update relevant docs in the same PR as the code change.
- **Examples** — prefer reproducible examples over prose where it aids understanding.

## Community Expectations

- **Be respectful and inclusive.** A Code of Conduct governs all project spaces; harassment
  or exclusionary behavior is not tolerated.
- **Assume good faith.** Discuss ideas, not people.
- **Decide in the open.** Significant decisions happen in issues, RFCs, and PRs so the
  whole community can follow and participate.
- **Credit contributions.** Every contribution counts and is acknowledged.

## License of Contributions

By contributing, you agree that your contributions are licensed under the project's
**Apache License 2.0**.

---

Welcome aboard. **Join. Build. Share.**
