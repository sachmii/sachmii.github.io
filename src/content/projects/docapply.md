---
title: DocApply
summary: >-
  Research-group administration, role-based access and privacy features for TUM's doctoral application
  portal. Bachelor's thesis, graded 1.0.
context: Bachelor's thesis · TUM (project then called TUMApply)
period: 2025 – 2026
status: completed
kind: engineering
order: 3
tools: [Java, Spring Boot, Spring Security, Angular, TypeScript]
links:
  - { label: "Code on GitHub", url: "https://github.com/ls1intum/doc-apply" }
---

## Problem

Doctoral applications involve many parties: applicants, professors and their research groups, and
administrators. They also involve a lot of personal data, which has to be handled in line with the GDPR.

## Approach

The portal is a client-server application with a Spring Boot backend and an Angular frontend, developed by
a team. My thesis added administration features for research groups and a role-based access model with
hierarchical permissions, and put privacy by design into practice: users can export their data, and data is
retained and deleted automatically according to defined rules.

## My role

I designed and implemented these features end to end, from the API to the user interface, as part of the
development team.

## Result

The features became part of the portal. My thesis, *Development of Administrative Tools and Privacy
Compliance for the TUM Doctoral Application Portal*, was graded 1.0 (German scale, 1.0 is best).
