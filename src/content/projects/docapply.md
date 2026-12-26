---
title: DocApply
summary: >-
  Research-group administration, role-based access and privacy features for TUM’s doctoral application
  portal.
context: Bachelor’s thesis · TUM (project then called TUMApply)
period: Sep 2025 – Mar 2026
status: completed
kind: engineering
order: 3
tools: [Java, Spring Boot, Spring Security, Angular, TypeScript]
illustration: access
links:
  - { label: "Code on GitHub", url: "https://github.com/ls1intum/doc-apply" }
  - { label: "My pull requests", url: "https://github.com/ls1intum/doc-apply/pulls?q=is%3Apr+author%3Asachmii+is%3Amerged" }
---

## Problem

Doctoral applications involve many parties: applicants, professors and their research groups, and
administrators. They also involve a lot of personal data, which has to be handled in line with the GDPR.

## Approach

The portal is a client-server application with a Spring Boot backend and an Angular frontend, developed by
a team. My thesis added two things:

- **Administration and access:** admins create and manage research groups, departments and schools, and a
  role-based model with hierarchical permissions controls who sees what.
- **Privacy by design:** users can export their data. Closed applications are deleted after six months and
  inactive accounts after a retention period, with a warning email first.

## My role

I designed and implemented these features end to end, from the API to the user interface, and contributed
more than 70 merged pull requests to the team’s codebase.

## Result

The features became part of the portal. My thesis, *Development of Administrative Tools and Privacy
Compliance for the TUM Doctoral Application Portal*, was graded 1.0 (German scale, 1.0 is best).
