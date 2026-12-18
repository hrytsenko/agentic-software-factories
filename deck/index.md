---
marp: true
theme: guide
lang: en
title: Agentic Software Factories
description: A lean guide for managers and staff engineers to adopting agentic software factories.
paginate: true
---

# Agentic Software Factories

**Agentic software factories** build on DevSecOps software factories, so that people and agents work together under the same controls. They shift further left, to developers, and start from the project itself.

1. **Agentic projects** are software projects that are sufficiently self-descriptive, self-verifying, operable, and connected so that an agent can perform meaningful engineering tasks without continuous human guidance.
2. **Agentic pipelines** are DevSecOps pipelines that are sufficiently governed, isolated, brokered, and durable so that they execute agentic project workflows reliably, repeatedly, and safely, with human oversight.

The adoption path is clear: projects first, then pipelines, which build on what the projects provide.

---

# Agentic projects

A coding agent knows how to work with code in general, but not with a specific project. An **agentic project** is the next layer of harness: it lets teams move from interactive development, where people guide agents, to unattended runs, where agents work on their own.

- **Context** makes project knowledge accessible and understandable to agents. Built from instruction files and reference documents.
- **Feedback** provides objective feedback about agent actions and results. Built from sensors and tests.
- **Lifecycle** converts recurring engineering activities into reusable processes. Built from commands and skills.
- **Ecosystem** gives agents access to the engineering ecosystem beyond the repository. Built from CLIs or MCP servers for code hosting and issue tracking.

---

# Agentic projects as a whole

Context tells the agent what to consider, lifecycle how to produce an outcome, feedback how to verify it, and ecosystem how to share it.

![h:360 An agentic project in a task: context, from instruction files and reference documents, leads to lifecycle, from commands and skills, which loops with feedback, from sensors and tests, until the outcome goes to ecosystem, from code hosting and issue tracking.](../src/assets/diagrams/agentic-projects.svg)

---

# Agentic pipelines

A coding agent and an agentic project make unattended runs possible, but someone still has to choose the agent and its environment, start each run, give it access, and keep its results. An **agentic pipeline** is the next layer of harness, which takes over this work.

- **Registry** defines what runs and where, from approved, versioned artifacts. Built from agent definitions and agent runners.
- **Runtime** runs each agent in its own sandbox. Built from sandboxes and workspaces.
- **Access** gives agents access to the outside world. Built from gateways and vaults.
- **State** keeps the history, progress, and lessons of runs beyond a single process. Built from traces, sessions, and memory.

---

# Agentic pipelines as a whole

The registry provides the approved agent and its environment, runtime runs the agent in isolation, access connects it to the outside world, and state makes the run traceable and durable.

![h:400 An agentic pipeline: the registry provides agent definitions and agent runners, runtime provides a sandbox and a workspace, access provides a gateway and a vault, and state keeps traces, sessions, and memory.](../src/assets/diagrams/agentic-pipelines.svg)

---

# Agentic tasks

A trigger starts an agentic task, a project workflow completes it, and its outcome ends at an existing DevSecOps control.

1. **Review** comments on pull requests and gives a verdict, at first only as a check.
2. **Investigation** looks into bug tickets and finds the likely cause in logs and metrics, at first only reporting it on the ticket.
3. **Implementation** turns change tickets into pull requests, at first only for changes that preserve behavior.
4. **Release** watches rollouts to continue or roll back, at first only rolling back on its own.

---

# Agentic tasks as a whole

A mature task hands its outcome to the next one. When all tasks mature, agents close the full cycle of software development, and people oversee the cycle instead of each step.

![The full cycle of agentic tasks: review approves a pull request, a promotion triggers a release, a rollback opens a bug ticket for investigation, investigation opens a change ticket for implementation, and implementation opens a pull request for a new review.](../src/assets/diagrams/agentic-tasks.svg)

---

# Agentic practices

Agentic practices run through all levels and decide how knowledge and responsibility are shared. They are not a step on the adoption path: they start with the first agentic project and continue as long as the factory runs.

- **Self-sufficient projects**: within a team, keep instructions, skills, hooks, and the rest of the harness in the project, not in personal agent setups.
- **Shared templates**: across the organization, start new projects from agentic templates and use these templates as the baseline for existing projects.
- **Human oversight**: between people and agents, identify changes with significant consequences from day one and keep their approval with people through a `CODEOWNERS` file.

---

# Takeaways

- **DevSecOps as a prerequisite**: agentic software factories build on DevSecOps software factories, so that people and agents work under the same controls.
- **Projects, then pipelines**: start with agentic projects, then move to agentic pipelines, which execute the workflows that the projects provide.
- **Mature tasks over time**: agents take on one kind of task at a time, from review to release, until they close the full cycle of software development.
- **Common ground**: people and agents share the same instructions, skills, and hooks, in the project within a team and through shared templates across the organization.
- **Human oversight**: people keep the approval of changes with significant consequences, however far agents mature.
