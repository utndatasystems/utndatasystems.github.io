---
layout: post
title: Cardinality Bounds Are Here and What This Means for Your Query Optimizer
date: 2026-10-30
description: Since the dawn of query optimization, we have been relying on 
related_publications: true
toc:
  sidebar: right

author: '<a href="https://stoianmihail.github.io/">Mihail Stoian</a>'
---

If you had the chance to watch Stonebraker's recent [interview](https://www.youtube.com/watch?v=YPObBOwIrHk) with [Ryan Peterman](https://www.youtube.com/@RyanLPeterman) earlier this year, you probably noticed his answer to Ryan's question "What is hardest part of that implementation?", referring to Ingres: "The Query Optimizer". And his reason: "It's algorithmically difficult". And, yes, it is.

In this blog post, we want to shed some light on the recent advances in the past years, also from our lab, in collaboration with Microsoft Gray Systems Lab, which led to have for the first time, after several decades of research in this field, both lower and upper bounds on join sizes. We would like to demonstrate the use case using our recent demonstration paper at VLDB'26 "How out-of-bounds are your cardinality estimates?", where we took under <microscope> PostgreSQL, DuckDB, and Fabric DW, and measured the quality of their estimates, not in terms of the well-known Q-error, but in terms of the number of bounds violations and the magnituted of this violation. In a nutshell, a cardinality estimator which has no violations is sound one.

Before we get started, you may wonder why having a sound cardinality estimator is beneficial. Note that, especially in a cloud data warehouse, many of the downstream tasks, such as query scheduling and resource estimation, heavily rely on the estimates. For instance, Fabric DW estimates the number of CPU cores to allocate to a query by relying on the estimated number of rows (and the row width). At cloud scale, one can observe massive underestimates in this metric, as we showed in our paper on [xBound](). Estimates are also helpful for join ordering, but, in this task, it is more about the _relative_ ranking of the estimates, rather than their absolute value.