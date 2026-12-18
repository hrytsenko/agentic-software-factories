---
title: Agentic pipelines
description: What agentic pipelines are and what it takes to run them.
---

A **coding agent** and an **agentic project** are the first two layers of harness around a model. Together they make unattended runs possible, but someone still has to choose the agent and its environment, start each run in isolation, give it access, and keep its results.

An **agentic pipeline** is the next layer of harness, which takes over this work. It is sufficiently governed, isolated, brokered, and durable so that it executes agentic project workflows reliably, repeatedly, and safely, with **human oversight** instead of continuous involvement.

| Pillar   | Property | Goal                                                                     |
| -------- | -------- | ------------------------------------------------------------------------ |
| Registry | Governed | Define what runs and where, from approved, versioned artifacts.          |
| Runtime  | Isolated | Run each agent in its own sandbox, isolated from other runs.             |
| Access   | Brokered | Give agents access to the outside world only through gateways.           |
| State    | Durable  | Keep the history, progress, and lessons of runs beyond a single process. |

In a run, the pillars work together: the registry provides the approved agent and its environment, runtime runs the agent in isolation, access connects it to the outside world, and state makes the run traceable and durable.

![An agentic pipeline: the registry provides agent definitions and agent runners, runtime provides a sandbox and a workspace, access provides a gateway and a vault, and state keeps traces, sessions, and memory.](../../assets/diagrams/agentic-pipelines.svg)

## Registry

In interactive development, a developer chooses the agent and the machine it runs on. In a pipeline, both are decided in advance and go into registries, where they are reviewed, approved, and versioned before use. A new version, such as one with a newer model or SDK, passes evaluation before approval, since the trust that a task has earned holds only for the version it was earned with.

1. **Agent definitions** are specifications of a specific agent, such as one that reviews, investigates, or implements: its model, the project workflow it runs, and its permissions, including the built-in tools and MCP servers it may use.
2. **Agent runners** are images that run agents: an agent loop built on a coding agent or its SDK, with the local tools and versions that the project needs, so that every run starts from the same environment that developers use.

[ORAS](https://github.com/oras-project/oras) is a reference tool for agent definitions. It pushes their files to an OCI registry as artifacts, so that a registry such as Harbor keeps definitions next to agent runner images, with the same versioning, signing, and access control.

## Runtime

In interactive development, a developer is responsible for risky actions. In a pipeline, the agent acts on its own, so the runtime contains whatever the agent does, and a mistake stays inside one run.

1. **Sandboxes** start each run from its agent runner, separate it from the host and the network, and let traffic out only through gateways. At first, the agent and the local tools share the sandbox, and later the tools can move to sandboxes of their own, so that they cannot reach the agent itself.
2. **Workspaces** give each run its own copy of the repository, such as a fresh clone or a worktree, on its own branch, so that runs do not share files or see each other's changes.

[Agent Sandbox](https://github.com/kubernetes-sigs/agent-sandbox) is a reference tool for sandboxes on Kubernetes. Its controller runs each sandbox from its agent runner as a pod under gVisor or Kata Containers. With its SDK, the agent can create sandboxes and run commands in them, so that the local tools move to sandboxes of their own.

## Access

When an agent accesses external systems, it brings risks of prompt injection, data exposure, and credential leaks. To manage these risks, each agent runs with its own short-lived identity and has no other credentials within reach.

1. **Gateways** control outbound requests and let through only approved destinations, including models, MCP servers, and API endpoints. They also screen this traffic in both directions and set guardrails on it, such as budgets per run and per workflow.
2. **Vaults** store the credentials for external systems and release them to gateways in exchange for the agent's identity, so that the agent never holds a secret.

[agentgateway](https://github.com/agentgateway/agentgateway) is a reference tool for gateways. It understands model and MCP traffic, so its policies can allow individual MCP tools, screen prompts and responses, and set token or spend budgets per key, which a pipeline can issue for each run or workflow.

## State

Whatever a run knows lives in its process, which ends when the run finishes or fails. State keeps what matters beyond the process: what happened in a run, where it stopped, and what runs have learned.

1. **Traces** record the prompts, tool calls, and results of every run, so that people can see what the agent did and why, audit it, track its cost, and reuse past tasks for evaluation.
2. **Sessions** keep the conversation of a run, so that a long run survives failures, and a finished run resumes when new input arrives, such as review comments on its pull request.
3. **Memory** keeps what agents learn across runs, such as a recurring failure and its fix, and feeds context instead of replacing it: the agent proposes its lessons as changes to project context through pull requests, so that the repository stays the source of truth for people and agents.

[Langfuse](https://github.com/langfuse/langfuse) is a reference tool for traces. It receives them over OpenTelemetry, groups them by run and session, tracks their cost, and turns past runs into datasets for evaluating new versions.
