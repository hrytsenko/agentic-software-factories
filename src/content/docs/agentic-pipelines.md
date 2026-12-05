---
title: Agentic pipelines
description: What agentic pipelines are and what it takes to run them.
---

A **coding agent** and an **agentic project** are the first two layers of harness around a model. Together they make unattended runs possible, but someone still has to choose the agent and its environment, start each run in isolation, give it access, and keep its results.

An **agentic pipeline** is the next layer of harness, which takes over this work. It is sufficiently governed, isolated, brokered, and durable so that it executes agentic project workflows reliably, repeatedly, and safely, with **human oversight** instead of continuous involvement.

| Pillar     | Property | Goal                                                                     |
| ---------- | -------- | ------------------------------------------------------------------------ |
| Governance | Governed | Define what runs and where, from approved, versioned definitions.        |
| Runtime    | Isolated | Run each agent in its own sandbox, isolated from other runs.             |
| Access     | Brokered | Give agents access to the outside world only through gateways.           |
| State      | Durable  | Keep the history, progress, and lessons of runs beyond a single process. |

For pipelines, coding agents usually use **token-based billing**. A subscription belongs to a developer, while a pipeline runs under its own identity, and its costs grow with every run. Budgets per run and per workflow keep spending predictable.

## Governance

In interactive development, a developer chooses the agent and the machine it runs on. In a pipeline, both are decided in advance and written down as definitions. These definitions go into registries as specifications, images, or executables, where they are reviewed, approved, and versioned before use.

1. **Agent definitions** describe what runs: a generic coding agent or a custom one built for a specific task, with its model, capabilities, and permissions.
2. **Environment definitions** describe where the agent runs: the local tools and versions that the project needs, so that every run starts from the same environment that developers use.

## Runtime

In interactive development, a developer is responsible for risky actions. In a pipeline, the agent acts on its own, so the runtime contains whatever the agent does, and a mistake stays inside one run.

1. **Execution sandboxes** start each run from its environment definition, separate it from the host and the network, and let traffic out only through gateways. Inside, they install only the local tools that the run needs and run them in nested sandboxes, so that the tools cannot reach the agent itself.
2. **Isolated workspaces** give each run its own copy of the repository, such as a fresh clone or a worktree, on its own branch, so that runs do not share files or see each other's changes.

## Access

When an agent accesses external systems, it brings risks of prompt injection, data exposure, and credential leaks. To manage these risks, each agent runs with its own short-lived identity and has no other credentials within reach.

1. **Access gateways** control outbound requests and let through only approved destinations, including models, MCP servers, and API endpoints. They also screen this traffic in both directions and set guardrails on it.
2. **Credential vaults** store the credentials for external systems and release them to gateways in exchange for the agent's identity, so that the agent never holds a secret.

## State

Whatever a run knows lives in its process, which ends when the run finishes or fails. State keeps what matters beyond the process: what happened in a run, where it stopped, and what runs have learned.

1. **Trace stores** record the prompts, tool calls, and results of every run, so that people can see what the agent did and why, audit it, track its cost, and reuse past tasks for evaluation.
2. **Session stores** keep the conversation of a run, so that a long run survives failures, and a finished run resumes when new input arrives, such as review comments on its pull request.
3. **Memory stores** keep what agents learn across runs, such as a recurring failure and its fix. Memory feeds context instead of replacing it: the agent proposes its lessons as changes to project context through pull requests, so that the repository stays the source of truth for people and agents.
