---
title: Listening for ALS
summary: >-
  Can short recordings of breathing and voice help screen for amyotrophic lateral sclerosis? An exploratory
  machine-learning study on speech and non-speech audio.
context: Clinical application project · TUM (minor in medicine)
period: Apr – Aug 2025
status: completed
kind: research
order: 2
tools: [Python, scikit-learn, openSMILE (eGeMAPS), wav2vec 2.0]
links: []
todo:
  - "Was this a solo or a team project? Adjust 'My role' if needed."
  - "Can the dataset be named? Add it under Approach if yes."
---

## Problem

ALS is often diagnosed late. Changes in breathing and voice may appear early and can be recorded cheaply,
which makes audio interesting as a non-invasive digital biomarker for screening.

## Approach

I compared two kinds of features: hand-crafted acoustic features (openSMILE, eGeMAPS) and embeddings from a
pretrained speech model (wav2vec 2.0). On top, I trained and tuned classical classifiers (SVC, Random
Forest, AdaBoost) with patient-independent splits, so that no person appears in both training and test
data, and tuned hyperparameters on a separate development set.

## My role

I selected the models and implemented the pipeline, experiments and analysis, and wrote the course
research report.

## Result

The best setup reached 79.8 % unweighted average recall on the held-out test set for a whistling task
(SVC with RBF kernel on wav2vec 2.0 features). This is an exploratory result on a limited dataset, written
up in an unpublished course report, not a clinical claim.
