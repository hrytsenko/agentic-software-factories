---
title: Agentic tasks
description: What agentic tasks are and in what order to adopt them.
---

An agentic pipeline runs an agent definition in an agent runner against a workspace to complete a task. An **agentic task** is a kind of engineering work that agents complete this way: a trigger starts it, a project workflow completes it, and its outcome ends at a control that the DevSecOps software factory already has. These controls provide human oversight and apply to people and agents alike.

**Triggers** start tasks on events, such as an opened pull request, a bug or change ticket, or a promotion, and tickets are opened by people, tools, alerts, or schedules. Triggers come from DevSecOps pipelines, but their input now goes straight into the prompt, so a trigger also decides how far its run is trusted: a pull request from a fork or a ticket from an outside reporter never starts a run that can write to the repository. **Outcomes** are what tasks produce, and they end at the same places that triggers start from: a task opens a pull request or a ticket, attaches a report to one, such as a comment or a check, or continues or rolls back a promotion.

Each task relies on both levels of the factory: the project defines how the task is done, and the pipeline defines what the agent may do. Agents take on one kind of task at a time, from safe to sophisticated: they report before they change code, and change code before they change production. Each task adds something over the one before it.

Each task matures as **traces** and **evaluation** build trust in the agent. Traces show how the agent decides, and evaluation checks its decisions against known results, such as past decisions of people, before the agent gets more authority.

A mature task hands its outcome to the next one: an investigation opens a change ticket, implementation turns it into a pull request, review approves it, release rolls it out, and a rollback opens a bug ticket for a new investigation. When all tasks mature, agents close the **full cycle** of software development, and people oversee the cycle instead of each step.

![The full cycle of agentic tasks: review approves a pull request, a promotion triggers a release, a rollback opens a bug ticket for investigation, investigation opens a change ticket for implementation, and implementation opens a pull request for a new review.](../../assets/diagrams/agentic-tasks.svg)

## Review

A pull request triggers a **review**, and the agent comments on the change and gives a verdict to approve or reject it. Review adds feedback on changes. It needs project context to review against, and access to code hosting to read the change and comment on it. Its risk is the input: a pull request is untrusted and can carry instructions, so its trigger decides how far the run is trusted.

At first, the verdict is reported as a check, not as an approval that counts toward required reviews, so a person still decides on the merge. Once the task matures, the verdict counts: rejecting is the safe direction, so it counts first, and approval follows, except for changes that always need human oversight.

## Investigation

A bug ticket from a person or an alert triggers an **investigation**, and the agent reads logs and metrics, finds the likely cause, and reports it on the ticket. Investigation adds diagnosis, which needs observability: the pipeline opens read-only access to logs and metrics through a gateway. Its risk is production data: the agent changes only tickets, but it reads data from production, so access needs additional care.

At first, the agent only reports, and the owner of the ticket checks the cause and decides what to do next. Once the task matures, the agent also opens a change ticket for the fix, which starts implementation.

## Implementation

A change ticket from a person, a tool, or a schedule triggers **implementation**, and the agent delivers a pull request, which then goes through the usual review. Implementation adds code changes, which rely on all four pillars of the project. The pipeline runs the build in a workspace inside a sandbox, with packages fetched through a gateway, and sessions keep the run, so that when reviewers leave comments, the agent resumes and addresses them instead of starting over. If review keeps sending the pull request back, a person takes over after a set number of rounds. Its risk is autonomy: the agent decides what to change, and passing checks show only that a change works, not that it should be made.

At first, the agent takes only tickets that preserve behavior, such as dependency updates and cleanups of deprecated code, and never changes context, sensors, or tests. When a ticket needs such changes, the agent leaves it to a person. Once the task matures, the agent also takes tickets that add functionality, change behavior, or fix bugs. It then updates functional tests along with the code and may change the harness of the project, such as linter rules, under human oversight.

## Release

A promotion triggers a **release**, and the agent watches the rollout: it reads logs and metrics and decides whether to continue or roll back. Release adds production changes: the pipeline opens access to deployments through a gateway, and the agent relies on the observability that investigation introduced. Its risk is production itself: it is the only task that changes production directly, so it comes last.

At first, access to deployments is limited to rolling back, which is the safe direction, so the agent rolls back on its own, while each step forward still passes a deployment gate where a person approves it. Once the task matures, the agent also approves steps forward at the deployment gate, except for changes that always need human oversight, and opens a bug ticket after each rollback, which starts a new investigation.
