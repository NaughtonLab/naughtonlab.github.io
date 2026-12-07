---
layout: page
title: Imaging and Mechanics of Fibrous Tissues
description: Physics-based simulation and machine learning that turn diffusion MRI into non-invasive measures of tissue microstructure.
img: /assets/video/REV-animation.gif
importance: 2
---

<figure style="float: right; padding-left:20px; padding-top:5px;">
<img src="/assets/video/REV-animation.gif"  width="350">
<figcaption>Diffusion MRI signal evolution in a simplified muscle model.</figcaption>
</figure>

## Imaging and Mechanics of Fibrous Tissues

The function of muscle, tendon, and other fibrous tissues depends on their **microstructure**: the size, packing, and alignment of fibers and cells. **Diffusion MRI (dMRI)** is sensitive to this structure without a biopsy, but the signal is hard to interpret. We are building physics-based simulations of the dMRI experiment and fast inverse models that turn images into quantitative, non-invasive measures of tissue microstructure.

<div style="clear: both;"></div>

### Simulating dMRI physics

We are developing a GPU-accelerated **lattice Boltzmann solver** for the Bloch–Torrey equation that handles thin, semi-permeable cell membranes in realistic tissue geometries, making large parameter sweeps practical.

### Microstructure inference

We are using these simulations to pin down which tissue features the signal can actually detect, and building **meta-model and Gaussian process** frameworks that estimate muscle fiber size, volume fraction, and permeability voxel by voxel, with uncertainty.

### Tendon, ligament, and reproductive tissue

With collaborators, we are applying these methods to collagen-rich tissues, including tendon, ligament, and engineered fiber constructs, and extending them to **diffusion MRI of reproductive tissue**.

### Current directions
- Microstructural biomarkers of muscle aging, sarcopenia, and response to exercise
- dMRI of reproductive and other collagen-rich soft tissues
- Pairing imaging with mechanics: relating measured microstructure to tissue stiffness and function

<br>

#### Related publications
- [Accelerated, physics-inspired inference of skeletal muscle microstructure from diffusion-weighted MRI](/pubs/2024_TMI.pdf){: target="_blank"}. Naughton N, Cahoon S, Sutton B, Georgiadis JG. *IEEE TMI*, 2024.
- [Lattice Boltzmann method for simulation of diffusion MRI physics in multiphase tissue models](/pubs/2020_PRE.pdf){: target="_blank"}. Naughton N, Tennyson CG, Georgiadis JG. *Physical Review E*, 2020.
- [Global sensitivity analysis of skeletal muscle dMRI metrics](/pubs/2020_MRM.pdf){: target="_blank"}. Naughton N, Georgiadis JG. *Magnetic Resonance in Medicine*, 2020.
- [Comparison of two-compartment exchange and continuum models of dMRI in skeletal muscle](/pubs/2019_PMB.pdf){: target="_blank"}. Naughton N, Georgiadis JG. *Physics in Medicine & Biology*, 2019.
- [Connecting diffusion MRI to skeletal muscle microstructure: leveraging meta-models and GPU-acceleration](/pubs/2019_PEARC.pdf){: target="_blank"}. Naughton N, Georgiadis JG. *PEARC*, 2019.
- [Assessment of mechanically induced changes in helical fiber microstructure using diffusion tensor imaging](/pubs/2023_ABE.pdf){: target="_blank"}. Pineda Guzman RA, Naughton N, *et al.* *Annals of Biomedical Engineering*, 2023.
- [Sensitivity analysis of effective transverse viscoelastic and diffusional properties of tissue with myelinated axons](/pubs/2021_PMB.pdf){: target="_blank"}. Sullivan DJ, *et al.* *Physics in Medicine & Biology*, 2021.
- [The effect of microstructural variations in tendon and ligament on diffusion tensor MRI](https://www.biorxiv.org/content/10.64898/2026.03.12.711135v1){: target="_blank"}. Focht M, Borole A, *et al.* *bioRxiv*, 2026.
