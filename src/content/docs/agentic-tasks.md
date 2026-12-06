---
title: Agentic tasks
description: What agentic tasks are and in what order to adopt them.
---

An agentic pipeline runs an agent definition against a workspace to complete a task. An **agentic task** is a kind of engineering work that agents complete this way: a trigger starts it, a project workflow completes it, and its outcome ends at a control that the DevSecOps software factory already has. These controls provide human oversight and apply to people and agents alike.

**Triggers** start tasks on events, such as an opened pull request, a labeled ticket, or an alert, and on schedules. They come from DevSecOps pipelines, but their input now goes straight into the prompt, so a trigger also decides how far its run is trusted: a pull request from a fork or a ticket from an outside reporter never starts a run that can write to the repository. **Outcomes** are what tasks produce: pull requests, tickets, and reports attached to tickets or pull requests, such as comments and checks.

Each task relies on both levels of the factory: the project defines how the task is done, and the pipeline defines what the agent may do. Agents take on one kind of task at a time, from safe to sophisticated: they report before they change code, and change code before they change production. Each task adds something over the one before it.

Each task matures as traces and evaluation build trust in the agent. Traces show how the agent decides, and evaluation checks its decisions against known results, such as past decisions of people, before the agent gets more authority.

A mature task hands its outcome to the next one: an investigation opens a ticket, implementation turns it into a pull request, review approves it, release rolls it out, and a rollback opens a ticket for a new investigation. When all tasks mature, agents close the full cycle of software development, and people oversee the cycle instead of each step.

## Review

A pull request triggers a **review**, and the agent comments on the change and gives a verdict to approve or reject it. At first, the verdict is reported as a check, not as an approval that counts toward required reviews, so a person still decides on the merge.

Review adds feedback on changes. It needs project context to review against, and access to code hosting to read the change and comment on it. Its risk is the input: a pull request is untrusted and can carry instructions, so its trigger decides how far the run is trusted.

Once the task matures, the verdict counts: rejecting is the safe direction, so it counts first, and approval follows, except for changes that always need human oversight.

## Investigation

A ticket, such as a bug report or an alert, triggers an **investigation**. The agent reads logs and metrics, finds the likely cause, and reports it on the ticket, where its owner decides what to do next.

Investigation adds diagnosis, which needs observability: the pipeline opens read-only access to logs and metrics through a gateway. Its risk is production data: the agent changes only tickets, but it reads data from production, so access needs additional care.

Once the task matures, the agent also opens a ticket for the fix, which starts implementation.

## Maintenance

A pull request from a tool, such as a dependency update bot, triggers **maintenance**, and the agent completes it: it adapts the code to breaking changes and fixes failing checks. It never changes context, sensors, or tests, so that it fixes the code instead of the rules that the code is checked against. When an update needs such changes, the agent leaves the pull request to a person. The pull request then goes through the usual review.

Maintenance adds stability changes. Project feedback decides when a change is correct, and the pipeline runs the build in an isolated workspace inside an execution sandbox, with packages fetched through a gateway. Its risk is low: the tool has already decided what to change, so the scope is narrow.

## Implementation

A ticket triggers **implementation**, and the agent delivers a pull request that adds new functionality or changes what exists. The pull request then goes through the usual review.

Implementation adds functionality changes, so the result depends on all four pillars of the project. Session stores keep the run, so that when reviewers leave comments, the agent resumes and addresses them, instead of starting over. If review keeps sending the pull request back, a person takes over after a set number of rounds. Its risk is autonomy: the agent decides what to change, including the harness of the project, such as linter rules, and changes to the harness always need human oversight.

## Release

A promotion triggers a **release**, and the agent watches the rollout: it reads logs and metrics and decides whether to continue or roll back. Rolling back is the safe direction, so the agent is first allowed to roll back on its own, while each step forward still passes a deployment gate where a person approves it.

Release adds production changes: the agent gets access to deployments, limited to rolling back, and relies on the observability that investigation introduced. Its risk is production itself: it is the only task that changes production directly, so it comes last.

Once the task matures, the agent also opens a ticket after each rollback, which starts a new investigation.
