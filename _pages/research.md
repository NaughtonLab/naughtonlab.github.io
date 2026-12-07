---
layout: page
title: research
permalink: /research/
description: A growing collection of our projects.
nav: true
nav_order: 1
# display_categories: [work, fun]
horizontal: false
---

## Research

The Biomechanical Systems Lab studies how soft, fibrous, and slender biological structures (muscles, tendons, octopus arms, snakes, spider webs) produce movement, process information, and change with health and disease. We combine **computational mechanics** (Cosserat rods, lattice Boltzmann methods), **medical imaging** (diffusion MRI, ultrasound), and **learning-based and neuromorphic control** to answer biological questions and turn the answers into new approaches for healthcare and soft robotics.

Click a project below to learn more.

<br>

<style>
  /* four cards per row: smaller titles, same-shape thumbnails */
  .projects .card-title { font-size: 1.3rem; line-height: 1.25; }
  .projects .card-img-top { aspect-ratio: 4 / 3; object-fit: cover; }
</style>

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
    <h2 class="category">{{ category }}</h2>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
