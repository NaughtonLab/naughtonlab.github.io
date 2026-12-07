---
layout: page
title: Bio-inspired & Neuromorphic Control of Soft Robots
description: Reinforcement learning, energy shaping, hierarchical, and spiking-reservoir control for soft, hyper-redundant arms.
img: /assets/video/soft_arm.gif
importance: 3
---

<figure style="float: right; padding-left:20px; padding-top:5px;">
<img src="/assets/video/soft_arm.gif"  width="350">
<figcaption>Reinforcement-learning control of a soft arm in the presence of obstacles.</figcaption>
</figure>

## Bio-inspired & Neuromorphic Control of Soft Robots

Soft robots have effectively infinite degrees of freedom but only a few actuators, and their dynamics are nonlinear and strongly coupled to the environment. The octopus controls such a body routinely. We are building learning-based, model-based, and neuromorphic controllers that make use of the body's own mechanics rather than fight it.

<div style="clear: both;"></div>

### Hierarchical, octopus-inspired control

Most of the octopus's neurons are in its arms. Taking this as a blueprint, we are building control architectures that split the work between high-level decision-making, arm-level motor execution with **energy-shaping controllers** that coordinate realistic muscle groups, and local sensory reflexes.

### Neural reservoirs and neuromorphic hardware

We are using **neural reservoirs** to control and model a bio-hybrid soft arm, and moving **spiking reservoirs onto neuromorphic hardware** to enable energy-efficient, on-board control of small, untethered soft robots.

### Learning-based control

We are coupling **Elastica** with reinforcement learning to train soft-arm controllers that track targets and move around obstacles.

### Current directions
- Closing the loop with physical soft robots and on-board neuromorphic chips
- Distributed, arm-level control inspired by the octopus axial nerve cord
- Combining neural and physical reservoirs, so the body itself does part of the computation (see [Physical Reservoir Computing](/projects/4_project/))

<br>

#### Related publications
- [Neural reservoir control of a bio-hybrid soft arm](/pubs/2026_PNAS.pdf){: target="_blank"}. Naughton N, Tekinalp A, Shivam K, Kim SH, Khairnar A, Kindratenko V, Gazzola M. *PNAS*, 2026.
- [Hierarchical control and learning of a foraging CyberOctopus](/pubs/2023_AIS.pdf){: target="_blank"}. Shih CH, Naughton N, *et al.* *Advanced Intelligent Systems*, 2023 (cover).
- [Energy shaping control of a muscular octopus arm moving in three dimensions](/pubs/2023_PRSA.pdf){: target="_blank"}. Chang HS, *et al.* *Proceedings of the Royal Society A*, 2023 (cover).
- [Controlling a CyberOctopus soft arm with muscle-like actuation](/pubs/2021_CDC.pdf){: target="_blank"}. Chang HS, *et al.* *IEEE CDC*, 2021.
- [Elastica: A compliant mechanics environment for soft robotic control](/pubs/2021_RAL.pdf){: target="_blank"}. Naughton N, *et al.* *IEEE RA-L*, 2021.
