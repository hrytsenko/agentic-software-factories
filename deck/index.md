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
2. **Agentic pipelines** are DevSecOps pipelines that execute agentic project workflows reliably, repeatedly, and safely without continuous human involvement.

The adoption path is clear: projects first, then pipelines, which build on what the projects provide.

---

# Agentic projects

Agentic projects let teams move from interactive development, where people guide agents, to unattended runs, where agents work on their own.

Two approaches prepare projects for this move:

- **Project over agent**: keep all means in the project, putting the team's setup over personal preferences.
- **Shared templates**: start new projects from agentic templates, so that they are agentic from the first commit, and use these templates as the baseline for existing projects.

---

# Pillars

Each property of an agentic project rests on one pillar:

- **Context** (self-descriptive) makes project knowledge accessible and understandable to agents. Built from instruction files, decision records, and project specification.
- **Feedback** (self-verifying) provides objective feedback about agent actions and results. Built from build scripts, git hooks, linters, and analyzers.
- **Workflows** (operable) convert recurring engineering activities into reusable processes. Built from commands and skills.
- **Ecosystem** (connected) gives agents access to the engineering ecosystem beyond the repository. Built from CLIs or MCP servers for code hosting and issue tracking.

---

# Agentic pipelines
