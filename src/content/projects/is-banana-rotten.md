---
title: Is Banana Rotten?
summary: ResNet18 classifier that tells fresh bananas from rotten ones, served through FastAPI
description: An image classifier that tells fresh bananas from rotten ones. A small end-to-end machine learning project, from training a model to serving it over HTTP
cover: ./img/is-banana-rotten.png
highlights:
  - Fine-tuned a ResNet18 model with fastai
  - Exported the model to ONNX for inference
  - Served predictions through a FastAPI endpoint
stack: [Python, fastai, ONNX, FastAPI]
links:
  demo: https://is-banana-rotten.tertiomodo.com/
  repo: https://github.com/tertiomodo/is-banana-rotten-server
featured: true
order: 1
caseStudy: false
---

## Why I built it

I wanted to go through the whole path of a computer vision project myself: train a model, export it and ship it behind a real API — not just a notebook.

## How it works

A pretrained ResNet18 is fine-tuned on two classes, fresh and rotten. For an input image the network outputs class probabilities through a softmax:

$$
p(y = k \mid x) = \frac{e^{z_k}}{\sum_j e^{z_j}}
$$

The trained model is exported to ONNX and loaded by a FastAPI service, which takes an uploaded image and returns the predicted class with its confidence.
