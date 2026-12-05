---
title: Agentic practices
description: What agentic practices are and how they run through every level.
---

Projects, pipelines, and tasks each have their own structure, but some practices run through all of them. **Agentic practices** keep the factory consistent as it grows: they decide where means live, which decisions stay with people, how means spread, and how far agents are trusted.

Practices are not a step on the adoption path. They start with the first agentic project and continue as long as the factory runs.

## Project over agent

Most means can be set up either in an agent or in the project. Agent memory, personal instructions, installed skills, agent hooks, and personal MCP servers differ between developers and agents, so the same task gives different results. Keep all means in the project instead, so that the move from interactive development to unattended runs loses nothing.

This keeps the project self-sufficient: whoever clones it, person or agent, gets everything needed to work on it. With all four pillars in place, the project is ready for unattended runs, which start a fresh agent in a clean environment where only the repository comes along.

## Human oversight

Over time, agents take on more responsibility for changes. Some changes, however, have significant consequences: changes to critical parts of the codebase, such as payments or authentication, carry financial or security risks; changes to external contracts, such as API specifications or data schemas, can disrupt clients; and changes to the harness, such as instructions, rulesets, or agent definitions, can weaken or break the controls around agents.

Human oversight identifies such changes from day one and keeps their approval with people. A `CODEOWNERS` file assigns people to the paths of each kind, and agents are never code owners, so their approval does not satisfy the required review. These boundaries set the minimum of human responsibility, so they stay in place however far agents mature.

## Shared templates

In DevSecOps software factories, new repositories usually start from a shared template rather than from an empty one, and organizations typically keep several templates for different languages or purposes. A template also sets the baseline for existing projects: it shows the minimum that every project has.

An agentic template extends such a template, so that a project is agentic from its first commit: it brings instruction files that describe the recommended project structure, a minimal set of checks, a minimal development lifecycle from ticket to pull request, and the integrations that this lifecycle needs. For existing projects, it shows the minimum that makes them agentic.

## Agent evaluation

Agents do not behave the same way over time: each change can make results better or worse without anyone noticing. In projects, these are changes to context, skills, or workflows, and in pipelines, changes to agent definitions, such as a move to a newer model. Without evaluation, such a change shows up only in the worst way: as a pull request reverted after an agent approved it, or as a release rolled back after an agent let it continue.

Evaluation catches these changes earlier. It runs agents on reference tasks with known results, and it reads the traces of real tasks, which show what the agent decided and why. It works in both directions: good signals move a task to its mature form, and bad signals move it back to a safer form until the cause is fixed.
