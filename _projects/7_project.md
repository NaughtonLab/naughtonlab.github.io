---
layout: page
title: Cephalopod Neuromechanics
description: How the octopus's distributed nervous system, muscles, and body mechanics work together to produce behavior.
importance: 7
published: false # DRAFT: remove this line (or set true) to publish
---

<!-- DRAFT: needs a thumbnail (img:) and review of "Current directions" -->

## Cephalopod Neuromechanics

The octopus is a natural experiment in a very different way to build a body and a brain. Most of its roughly 500 million neurons are in its arms, not its central brain, and each arm is a boneless muscular hydrostat with practically unlimited degrees of freedom. Behavior does not come from the brain alone. It emerges from the interaction of **central commands, local neural circuits in the arms, sensory feedback, and the mechanics of the body itself**.

We study this whole loop, from nervous system to muscle to body to environment. Our approach combines detailed physical models with measurements from real animals.

### A virtual octopus
Our **CyberOctopus** models pair a muscle-by-muscle arm model, built from dMRI tractography and histology, with control architectures modeled on octopus neurophysiology. High-level decisions, arm-level motor programs, and local sensory reflexes each run at their own level. This split makes multi-arm foraging in cluttered 3D environments tractable, and the models make it possible to test specific hypotheses about how octopus control is organized.

### Mechanical intelligence in the arm
Our models show that the arm's muscle layout does part of the control work: a small number of coordinated activation patterns produce the arm's characteristic bending, twisting, and reaching. This points to a division of labor in which the body's mechanics simplify the problem the nervous system has to solve.

### Measuring the real animal
To ground these models, we are developing ways to observe what happens inside a moving arm, including ultrasound tracking of internal deformation (NSF DCSD) and stretchable intramuscular EMG arrays (see [Measuring Movement in Soft-Bodied Animals](/projects/5_project/)).

### Current directions
- Testing model predictions of muscle recruitment against in vivo measurements
- Roles of local arm circuitry and sensory feedback (e.g., from suckers) in coordinating movement
- Comparative neuromechanics across cephalopods with different arm and tentacle architectures

<br>

#### Related publications
- Naughton N. [Muscular Hydrostats](/pubs/2026_CurrBio.pdf){: target="_blank"}. *Current Biology*, 2026.
- Tekinalp A, Naughton N, *et al.* [Topology, dynamics, and control of a muscle-architected soft arm](/pubs/2024_PNAS.pdf){: target="_blank"}. *PNAS*, 2024.
- Shih CH, Naughton N, *et al.* [Hierarchical control and learning of a foraging CyberOctopus](/pubs/2023_AIS.pdf){: target="_blank"}. *Advanced Intelligent Systems*, 2023.
- Chang HS, *et al.* [Energy shaping control of a muscular octopus arm moving in three dimensions](/pubs/2023_PRSA.pdf){: target="_blank"}. *Proceedings of the Royal Society A*, 2023.
