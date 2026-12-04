---
title: Agentic projects
description: What agentic projects are and what it takes to build them.
---

A **coding agent** is the first layer of harness around a model. It runs the model in a loop with built-in tools to read and edit files, run commands, and search the code. The agent knows how to work with code in general, but not with a specific project.

An **agentic project** is the next layer of harness. It is sufficiently self-descriptive, self-verifying, operable, and connected so that an agent can perform meaningful engineering tasks without continuous human guidance. This lets teams move from **interactive development**, where people guide agents, to **unattended runs**, where agents work on their own.

Each property rests on one pillar of the project:

| Pillar    | Property         | Goal                                                                   |
| --------- | ---------------- | ---------------------------------------------------------------------- |
| Context   | Self-descriptive | Make project knowledge accessible and understandable to agents.        |
| Feedback  | Self-verifying   | Provide objective feedback about agent actions and results.            |
| Workflows | Operable         | Convert recurring engineering activities into reusable processes.      |
| Ecosystem | Connected        | Give agents access to the engineering ecosystem beyond the repository. |

Each pillar is built from means, from simple to advanced.

For interactive development, coding agents are usually sold by **subscription**, for a flat fee per developer. Token-based billing is also possible, but a subscription usually costs significantly less, keeps spending predictable, and leaves room to experiment.

## Approaches

Two approaches prepare projects for unattended runs.

### Project over agent

Most means can be set up either in an agent or in the project. Personal instructions, installed skills, agent hooks, and personal MCP servers differ between developers and agents, so the same task gives different results. Keep all means in the project:

- **Context** goes into files in the repository, not into agent memory or personal instructions.
- **Feedback** runs in project scripts and git hooks, which work for any agent and any person.
- **Workflows** are commands and skills in the repository, versioned and reviewed like code.
- **Ecosystem** integrations are configured in the project, with credentials kept outside it.

This keeps the project self-sufficient: whoever clones it, person or agent, gets everything needed to work on it. With all four pillars in place, the project is ready for unattended runs, which start a fresh agent in a clean environment where only the repository comes along.

### Shared templates

In DevSecOps software factories, new repositories usually start from a shared template rather than from an empty one, and organizations typically keep several templates for different languages or purposes. An agentic template extends such a template, so that a project is agentic from its first commit:

- **Context**: instruction files that describe the recommended project structure.
- **Feedback**: a minimal set of checks.
- **Workflows**: a minimal development lifecycle, from ticket to pull request.
- **Ecosystem**: the integrations that these workflows need.

The template also sets the baseline for existing projects: it shows the minimum that every agentic project has.

## Pillars

### Context

An agent knows about the project only what it can read. Knowledge outside its reach does not exist for it.

1. **Instruction files** describe the purpose, structure, and conventions of the project, such as an `AGENTS.md` at the root of the repository, with nested files for parts that need more detail.
2. **Decision records** capture individual decisions and their reasons, so that the agent follows them instead of making them again. **Architecture decision records (ADRs)** are a well-known format for them.
3. **Project specification** describes what the project should be as a whole, so that the agent sees the goal and not only the track of decisions that led here. With **spec-driven development (SDD)**, each change has its own specification, and the project specification is maintained across these changes.

Context is maintained as code: it goes through review and is updated in the same change that makes it stale. Stale context is worse than none, because agents continue to follow it.

### Feedback

The judgment of an agent about its own work is not enough. Objective feedback comes from tools that decide whether a change is correct, so that the agent can find and fix its mistakes before it hands off results to people or other agents.

1. **Build scripts and git hooks** compile and test the project, and run checks automatically at the right moments, such as before a commit.
2. **Linters and analyzers** enforce conventions and decisions, and detect bugs, security issues, and risky patterns.

Feedback works best when it is fast and its messages say what to fix. The same checks run locally and in the DevSecOps pipeline, so that people and agents work under the same controls.

### Workflows

Recurring engineering activities, such as implementing a ticket, fixing a failing build, or updating dependencies, follow the same steps every time. Written down once, they give consistent results for every developer and every agent.

1. **Commands** are saved prompts that a person runs by name for a specific task, such as merging a pull request.
2. **Skills** are packaged instructions, with scripts and references where needed, that the agent loads when a task requires them, by itself or on request.

Every workflow states its **definition of done (DoD)** in terms that the agent can check: feedback passes, context is updated where the change requires it, and the result has the expected form, such as a pull request with a description. Without a DoD, the agent stops when it decides that it is done.

### Ecosystem

Engineering work does not end at the source code. Tickets hold requirements, and pull requests hold reviews.

1. **Code hosting** gives access to pull requests, review comments, and pipeline results.
2. **Issue tracking** gives access to tickets and requirements, and lets the agent update status and report progress.

An agent accesses these systems through CLIs or MCP servers, on behalf of the engineer who uses it. Even so, access follows least privilege, which makes the later move to pipelines easier.
