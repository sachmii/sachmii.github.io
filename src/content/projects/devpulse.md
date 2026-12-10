---
title: DevPulse
summary: >-
  A containerised incident logbook for DevOps teams with LLM-assisted log analysis. I worked on the
  frontend, CI/CD and deployment.
context: Team project · TUM
period: "2026"
status: completed
kind: engineering
order: 4
tools: [React, Spring Boot, FastAPI, Docker, Kubernetes, Azure, GitHub Actions]
cover: ../../assets/devpulse-dashboard.png
coverAlt: "DevPulse dashboard: incoming system logs on the left, the AI insights panel on the right."
links:
  - { label: "Code on GitHub", url: "https://github.com/AET-DevOps26/team-setops" }
---

## Problem

When something breaks in production, teams lose time searching old alerts and writing up what happened.

## Approach

DevPulse is a microservice application (Spring Boot, React, FastAPI) that collects system alerts, uses a
large language model to summarise them and draft troubleshooting notes, and retrieves related past
incidents. It runs on Kubernetes on an Azure VM.

## My role

I contributed frontend features in React and worked on the CI/CD pipeline (GitHub Actions: tests, Docker
images, Kubernetes manifests) and the deployment on Azure.

## Result

A working, deployed application, completed as a team.
