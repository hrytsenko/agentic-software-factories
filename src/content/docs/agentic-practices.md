---
title: Agentic practices
description: What agentic practices are and how they run through every level.
---

Projects, pipelines, and tasks each have their own structure, but some practices run through all of them. **Agentic practices** keep the factory consistent as it grows: they decide how knowledge is shared within a team and across the organization, and how responsibility is divided between people and agents.

Practices are not a step on the adoption path. They start with the first agentic project and continue as long as the factory runs.

## Self-sufficient projects

Most of the harness can be set up either in an agent or in the project. Agent memory, personal instructions, installed skills, agent hooks, and personal MCP servers differ between developers and agents, so the same task gives different results. Keep it in the project instead, so that the move from interactive development to unattended runs loses nothing.

This keeps the project self-sufficient: whoever clones it, person or agent, gets everything needed to work on it. With all four pillars in place, the project is ready for unattended runs, which start a fresh agent in a clean environment where only the repository comes along.

The same applies to mistakes. When an agent repeats a mistake, a correction in the chat or in agent memory helps only one developer, while a fix in the instructions, sensors, or skills of the project stops it for everyone, including unattended runs.

## Shared templates

In DevSecOps software factories, new repositories usually start from a shared template rather than from an empty one, and organizations typically keep several templates for different languages or purposes. A template also sets the baseline for existing projects: it shows the minimum that every project has.

An agentic template extends such a template, so that a project is agentic from its first commit: it brings instruction files that describe the recommended project structure, a minimal set of checks, a minimal development lifecycle from ticket to pull request, and the integrations that this lifecycle needs. For existing projects, it shows the minimum that makes them agentic.

## Human oversight

Over time, agents take on more responsibility for changes. Some changes, however, have significant consequences: changes to critical parts of the codebase, such as payments or authentication, carry financial or security risks; changes to external contracts, such as API specifications or data schemas, can disrupt clients; and changes to the harness, such as instructions, rulesets, or agent definitions, can weaken or break the controls around agents.

Human oversight identifies such changes from day one and keeps their approval with people. A `CODEOWNERS` file assigns people to the paths of each kind, and only to them, since a catch-all owner for the whole repository would keep every approval with people, even after review matures. Agents are never code owners, so their approval does not satisfy the required review, and pipelines check the same paths at deployment gates so that a person also approves the release of such changes. These boundaries set the minimum of human responsibility, so they stay in place however far agents mature.
