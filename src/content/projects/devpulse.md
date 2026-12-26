---
title: DevPulse
summary: >-
  An incident logbook for DevOps teams with LLM-assisted log analysis. I worked on the dashboard,
  CI/CD and deployment.
context: Team project · TUM
period: Apr – Jul 2026
status: completed
kind: engineering
order: 4
tools: [React, Kubernetes, Terraform, Azure, Ansible, Docker, GitHub Actions, Spring Boot, FastAPI]
cover: ../../assets/devpulse-dashboard.png
coverAlt: "DevPulse dashboard: incoming system logs on the left, the AI insights panel on the right."
links:
  - { label: "Code on GitHub", url: "https://github.com/AET-DevOps26/team-setops" }
  - { label: "My pull requests", url: "https://github.com/AET-DevOps26/team-setops/pulls?q=is%3Apr+author%3Asachmii+is%3Amerged" }
---

## Problem

When something breaks in production, teams lose time searching old alerts and writing up what happened.

## Approach

DevPulse is a microservice application (Spring Boot, React, FastAPI) that collects system alerts, uses a
large language model to summarise them and draft troubleshooting notes, and retrieves related past
incidents. A switch in the dashboard selects a local or a cloud model.

## My role

I worked on the React dashboard and its connection to the backend, the Kubernetes manifests, the CI/CD
pipeline in GitHub Actions, and the Azure deployment with Terraform and Ansible.

## Result

The team deployed the application in two independent environments: a Kubernetes cluster and an Azure VM
running Docker Compose, both updated automatically from GitHub Actions.
