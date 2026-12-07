---
title: Agentic projects
description: What agentic projects are and what it takes to build them.
---

A **coding agent** is the first layer of harness around a model. It runs the model in a loop with built-in tools to read and edit files, run commands, and search the code. The agent knows how to work with code in general, but not with a specific project.

An **agentic project** is the next layer of harness. It is sufficiently self-descriptive, self-verifying, operable, and connected so that an agent can perform meaningful engineering tasks without continuous human guidance. This lets teams move from **interactive development**, where people guide agents, to **unattended runs**, where agents work on their own.

| Pillar    | Property         | Goal                                                                   |
| --------- | ---------------- | ---------------------------------------------------------------------- |
| Context   | Self-descriptive | Make project knowledge accessible and understandable to agents.        |
| Feedback  | Self-verifying   | Provide objective feedback about agent actions and results.            |
| Lifecycle | Operable         | Convert recurring engineering activities into reusable processes.      |
| Ecosystem | Connected        | Give agents access to the engineering ecosystem beyond the repository. |

Each pillar is built from **means**, such as instruction files, tests, or skills, which the sections below describe.

In a task, the pillars work in sequence: context tells the agent what to consider, lifecycle how to produce an outcome, feedback how to verify it, and ecosystem how to share it. When feedback finds a mistake, the agent returns to the workflow and fixes it before it shares the outcome.

![An agentic project in a task: context, from instruction files and reference documents, leads to lifecycle, from commands and skills, which loops with feedback, from sensors and tests, until the outcome goes to ecosystem, from code hosting and issue tracking.](../../assets/diagrams/agentic-projects.svg)

## Context

An agent knows about the project only what it can read. Knowledge outside its reach does not exist for it. Context is maintained as code: it goes through review and is updated in the same change that makes it stale. Stale context is worse than none, because agents continue to follow it.

1. **Instruction files** describe the purpose, structure, and conventions of the project, such as an `AGENTS.md` at the root of the repository, with nested files for parts that need more detail. The agent loads them automatically, so they stay short and point to the rest.
2. **Reference documents** capture decisions and specifications, and the agent reads them only when a task needs them. **Architecture decision records (ADRs)** keep important decisions and their reasons, and **spec-driven development (SDD)** keeps change specifications, which explain the intent of each change.

## Feedback

The judgment of an agent about its own work is not enough. Objective feedback comes from tools that decide whether a change is correct, so that the agent can find and fix its mistakes before it hands off results to people or other agents. These tools run locally, through build scripts and git hooks, and in DevSecOps pipelines, so that people and agents work under the same controls. An agent runs these tools after every change and trusts every failure, so they are fast and deterministic: a flaky check sends it after mistakes it did not make.

1. **Sensors**, such as linters, analyzers, and detectors, inspect the code without running it: they enforce conventions and decisions, and find risky patterns and security issues.
2. **Tests** run the project and check that a change does not break what worked before, above all its contracts. The agent updates functional tests along with the code, and sensors flag tests that it skips or deletes, since that is the easiest way to make a failing check pass. Contract tests are part of the harness, so changing them needs human oversight.

[Semgrep](https://github.com/semgrep/semgrep) is a reference tool for static analysis. Its rules look like the code they match, so teams can write their own conventions and decisions as rules next to ready-made security ones. The same rules run in a pre-commit hook and in pipelines.

## Lifecycle

Recurring engineering activities, such as implementing a ticket, fixing a failing build, or updating dependencies, follow the same steps every time. Written down once as **workflows**, they give consistent results for every developer and every agent, and together they make up the development lifecycle of the project.

1. **Commands** are simple workflows that complete a specific, bounded task, such as creating a pull request.
2. **Skills** are complex workflows that complete tasks requiring a specific procedure and knowledge, with a clear **definition of done (DoD)** that the agent can check.

[OpenSpec](https://github.com/Fission-AI/OpenSpec) is a reference tool that makes SDD part of the project lifecycle. It installs skills for each step of a change, from proposal to implementation to archive, and teams can configure them to fit their own process.

## Ecosystem

Engineering work does not end at the source code: it is also tracked and reviewed in surrounding systems. An agent accesses these systems through CLIs or MCP servers, on behalf of the engineer who uses it. Even so, access follows least privilege, which makes the later move to pipelines easier.

1. **Code hosting** gives access to pull requests, review comments, and pipeline results.
2. **Issue tracking** gives access to tickets and requirements, and lets the agent update status and report progress.

[GitHub CLI](https://github.com/cli/cli) is a reference tool for both code hosting and issue tracking, when a team tracks its work in GitHub. It covers pull requests, pipeline runs, issues, and projects, and works with fine-grained tokens, so the agent gets only the access it needs.
