---
title: Putting driving VLAs in the loop
summary: >-
  A model-agnostic framework that runs vision-language-action models for autonomous driving in closed loop
  on TUM’s virtual research vehicle, so that different models can be compared under the same rules.
context: Interdisciplinary project · TUM, Professorship of Autonomous Vehicle Systems (Prof. Johannes Betz)
period: Aug 2026 – present
status: ongoing
kind: research
order: 1
tools: [Python, PyTorch, Hugging Face Transformers, CARLA, ROS 2 Humble, Autoware, Docker]
illustration: pipeline
links: []
---

## Problem

Vision-language-action (VLA) models for driving are usually trained and benchmarked on their own datasets,
sensor setups and simulators. Whether they still drive sensibly in a different vehicle, with a different
camera and a real vehicle controller, is much less clear. And when such a model fails in closed loop, it is
often hard to say whether the model, the integration or the controller is to blame.

## Approach

The framework connects driving VLAs to vEDGAR, the virtual version of TUM's research vehicle EDGAR, in
CARLA. Vehicle control runs through ROS 2 and Autoware. Each model sits behind the same observation and
trajectory interfaces and runs in its own isolated process, so models can be swapped without touching the
rest of the pipeline. Every run is recorded and can be replayed offline.

Scenarios, controllers, stop criteria and limits are fixed before each comparison. Every run reports
separately whether the data was valid, whether inference worked and how the drive ended. The main measure
is simple: how long does the car stay in its own lane?

## My role

I designed the system and the experiments, run the experiments and analyse the results. I wrote the
fine-tuning code myself; the framework code is written with AI assistance.

## Where it stands

- **Running:** four models drive through the same pipeline in closed loop (ReCogDrive, CoWorld, AUGUstus
  and SimLingo). AutoVLA runs offline.
- **In progress:** fine-tuning selected models on the EDGAR sensor setup and integrating LiDAR-based models.
- **Next:** evaluating the main comparison in January 2027, then testing the fine-tuned models in CARLA.
  Results will be summarised here.
