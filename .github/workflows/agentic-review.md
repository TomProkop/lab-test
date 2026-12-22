---
description: Reviews pull requests against the warehouse specifications and engineering guide.

on:
  pull_request:
    types: [opened, synchronize, reopened]

permissions:
  contents: read
  pull-requests: read

engine:
  id: copilot
  version: 1.0.129
  # The version is pinned and its publication date has been verified manually.
  cooldown: 0

max-turns: 30

tools:
  github:
    toolsets: [pull_requests, repos]

safe-outputs:
  create-pull-request-review-comment:
    max: 10
    side: RIGHT
  submit-pull-request-review:
    max: 1
    allowed-events: [COMMENT]
  add-comment:
    max: 1
    hide-older-comments: true

timeout-minutes: 15
---

# Agentic review

Review pull request #${{ github.event.pull_request.number }} in ${{ github.repository }}.

Build and test workflows report whether the project compiles and its tests pass. Review the
behavior, data ownership, security and fit with this repository's specs; do not duplicate CI
results.

## Before reviewing

1. Read `.github/review/ARCHITECTURE.md`.
2. Read the relevant `docs/design/` specification and acceptance criteria.
3. Inspect `WarehouseManagement.slnx` and the relevant project files to establish the actual
   component ownership and project types.
4. Read the pull request title and description to understand the intended change.
5. Inspect the complete diff and surrounding code for each changed file.

## Review for

- Behavior that violates a spec or duplicates a server-enforced rule in a way that changes
  behavior.
- Tests weakened or removed while changing the behavior they protect. Compare the old and new
  assertions and explain the lost guarantee.
- Security privileges or data access broader than the changed workflow needs.
- Components added to the wrong solution or defined in more than one place.
- Other defects likely to break user-visible behavior, corrupt stock data, expose data or break
  deployment.

Do not infer defects from names alone. Verify each concern against the relevant spec and existing
implementation. Do not report formatting, naming preferences, speculative risks, or issues already
reported by build and test checks. If evidence is insufficient, do not report a finding.

## Report

For each actionable finding, create one inline review comment on the changed line. Explain the
observable problem, cite the relevant spec or existing implementation, and give a concrete
correction. Keep comments concise.

Then submit one review with event `COMMENT`. Summarize findings in severity order and state what a
person should decide before merging. If there are no findings, submit a one-sentence review saying
that and do not post inline comments. Never approve or request changes.
