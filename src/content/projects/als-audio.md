---
title: Listening for ALS
summary: >-
  Can short audio recordings, from speech to whistling, help screen for amyotrophic lateral sclerosis? An
  exploratory machine-learning study.
context: Clinical application project · TUM (minor in medicine)
period: Apr – Aug 2025
status: completed
kind: research
order: 2
tools: [Python, scikit-learn, openSMILE (eGeMAPS), wav2vec 2.0]
illustration: audio
links: []
---

## Problem

ALS is often diagnosed late. Changes in breathing and voice may appear early and can be recorded cheaply,
which makes audio interesting as a non-invasive digital biomarker for screening.

## Approach

I compared two kinds of features on speech and non-speech recordings: hand-crafted acoustic features
(openSMILE, eGeMAPS) and embeddings from a pretrained speech model (wav2vec 2.0). On top, I trained
classical classifiers (SVC, Random Forest, AdaBoost). The splits were patient-independent, so no person
appears in both training and test data, and hyperparameters were tuned on a separate development set.

## My role

I selected the models, implemented the pipeline, ran the experiments and analysis, and wrote the course
research report.

## Result

The best result came from a non-speech task, whistling: 79.8 % unweighted average recall on the held-out
test set, with an SVC (RBF kernel) on wav2vec 2.0 features. Unweighted average recall gives every class the
same weight, regardless of how many recordings it has.

The dataset was small and this was the best of several setups, so I read the number as a reason to look
closer, not as a clinical claim. The report is unpublished.
