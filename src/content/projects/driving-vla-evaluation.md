---
title: Putting driving VLAs in the loop
summary: >-
  A model-agnostic framework that runs vision-language-action models for autonomous driving in closed loop
  on TUM's virtual research vehicle, so that different models can be compared under the same rules.
context: Interdisciplinary project · TUM, Professorship of Autonomous Vehicle Systems (Prof. Johannes Betz)
period: Aug 2026 – present
status: ongoing
kind: research
order: 1
tools: [Python, PyTorch, Hugging Face Transformers, CARLA, ROS 2 Humble, Autoware, Docker]
links: []
todo:
  - "Clear with supervisor before going live: wording of the result, any CARLA clips/GIFs, link to code."
  - "After clearance, re-add under Approach: A first comparison collected 160 valid drives across four scenarios and two lateral controllers."
  - "Add one result sentence after the main comparison (planned for January 2027)."
  - "Decide whether to name the supervisor (Prof. Johannes Betz) on the public site."
---

## Problem

Vision-language-action (VLA) models for driving are usually trained and benchmarked on their own datasets,
sensor setups and simulators. Whether they still drive sensibly when placed in a different vehicle, with a
different camera and a real vehicle controller, is much less clear. And when such a model fails in closed
loop, it is often hard to say whether the model, the integration or the controller is to blame.

## Approach

The framework connects driving VLAs to vEDGAR, the virtual version of TUM's research vehicle EDGAR, in
CARLA. Vehicle control runs through ROS 2 and Autoware. Each model sits behind the same observation and
trajectory interfaces and runs in its own isolated process, so models can be swapped without touching the
rest of the pipeline. Every run is recorded and can be replayed offline.

All models are tested under the same rules, fixed before each comparison (scenarios, controllers, stop criteria and
limits), and every run reports separately whether the data was valid, whether inference worked and how the
drive ended. The main measure is simple: how long does the car stay in its own lane?

Four models currently run through the same pipeline in closed loop (ReCogDrive, CoWorld, AUGUstus and
SimLingo); AutoVLA runs offline.

## My role

Concept and system design, experiment design, running the experiments and analysis. The implementation is
AI-assisted; I wrote the fine-tuning code myself.

## Result

The main comparison is being evaluated and will be summarised here in early 2027.

## What's next

- Fine-tuning selected models on the EDGAR sensor setup and evaluating them again in CARLA.
- Integrating LiDAR-based driving models.
