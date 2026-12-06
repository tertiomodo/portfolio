---
# SAMPLE POST: shows how Markdown, tags and KaTeX formulas render. Replace or delete it.
title: Gradient descent, derived by hand
description: From the chain rule to a working optimizer in a few lines of Python
date: 2026-11-28
tags: [math, ml]
cover: ./img/cover-for-gradient-article.png
draft: true
---

Almost every model you train today — from linear regression to large language models — learns the same way: it nudges its parameters a little at a time in the direction that reduces the error. That procedure is gradient descent. Let's derive it from scratch.

## The idea

We have a loss function $L(\theta)$ that measures how wrong the model is for parameters $\theta$. Its gradient $\nabla L(\theta)$ points in the direction where the loss grows fastest, so we step the opposite way:

$$
\theta_{t+1} = \theta_t - \eta \, \nabla L(\theta_t)
$$

Here $\eta$ is the learning rate — the size of each step.

## A worked example

Take a linear model $\hat{y} = wx + b$ and the mean squared error over $n$ points:

$$
L(w, b) = \frac{1}{n} \sum_{i=1}^{n} \left( w x_i + b - y_i \right)^2
$$

Applying the chain rule gives the two partial derivatives we need:

$$
\frac{\partial L}{\partial w} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)\, x_i,
\qquad
\frac{\partial L}{\partial b} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)
$$

## In code

```python
def gradient_descent(x, y, lr=0.01, steps=1000):
    w, b = 0.0, 0.0
    n = len(x)
    for _ in range(steps):
        y_hat = w * x + b
        dw = 2 / n * ((y_hat - y) * x).sum()
        db = 2 / n * (y_hat - y).sum()
        w -= lr * dw
        b -= lr * db
    return w, b
```

> **Choosing η.** Too large and the loss jumps around or diverges; too small and training crawls. Start small and plot the loss.
