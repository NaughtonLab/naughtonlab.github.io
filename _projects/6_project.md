---
layout: page
title: Muscle Health Across the Lifespan
description: Non-invasive imaging biomarkers of how skeletal muscle microstructure changes with age, disease, and exercise.
importance: 6
published: false # DRAFT: remove this line (or set true) to publish
---

<!-- DRAFT: needs a thumbnail (img:) and review of "Current directions" -->

## Muscle Health Across the Lifespan

Muscle health is central to mobility, metabolic health, and quality of life, and it declines with age. Muscle fibers shrink and are lost, connective tissue and fat build up, and the tissue's internal organization changes. Clinical measures such as muscle size and strength capture the end result but say little about the **microstructural changes** that drive it, and those changes may begin long before function is lost.

Our goal is to make muscle microstructure measurable **non-invasively, in living people**, so that aging, disease, and the effects of diet and exercise can be tracked over time without a biopsy.

### From MRI signal to muscle fibers
Building on our physics-based models of diffusion MRI (see [Imaging and Mechanics of Fibrous Tissues](/projects/2_project/)), we have developed inference tools that estimate fiber diameter, volume fraction, membrane permeability, and intra- and extracellular diffusivity voxel by voxel, with uncertainty estimates. Histology confirmed that fiber diameter and volume fraction are estimated accurately, and a shortened acquisition protocol performed about as well, an important step toward clinical scan times.

### Knowing what the signal can (and cannot) tell us
Our sensitivity analyses show that some features, such as fiber diameter and intracellular diffusivity, strongly shape the dMRI signal, while others, such as extracellular volume fraction, are harder to detect once realistic noise is present. Knowing these limits up front helps us design imaging protocols and interpret clinical results correctly.

### Current directions
- Microstructural signatures of age-related muscle loss (sarcopenia)
- Tracking muscle adaptation to exercise and nutrition interventions
- Linking imaged microstructure to muscle force and mechanical function using rod-based muscle models
- Translating the inference framework to clinical scanners and protocols

<br>

#### Related publications
- Naughton N, Cahoon S, Sutton B, Georgiadis JG. [Accelerated, physics-inspired inference of skeletal muscle microstructure from diffusion-weighted MRI](/pubs/2024_TMI.pdf){: target="_blank"}. *IEEE TMI*, 2024.
- Naughton N, Georgiadis JG. [Global sensitivity analysis of skeletal muscle dMRI metrics](/pubs/2020_MRM.pdf){: target="_blank"}. *Magnetic Resonance in Medicine*, 2020.
- Naughton N, Georgiadis JG. [Comparison of two-compartment exchange and continuum models of dMRI in skeletal muscle](/pubs/2019_PMB.pdf){: target="_blank"}. *Physics in Medicine & Biology*, 2019.
