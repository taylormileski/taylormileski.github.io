---
layout: page
title: Experience
permalink: /experience/
screen: experience
description: Work experience and resume for Taylor Mileski, social strategy professional.
---
<p class="lead">From product and show launches to live events, I've helped brands build community and create scroll-stopping social-first content that works.</p>

<ol class="timeline">
{% for job in site.data.experience %}
  <li class="timeline__item">
    <h2 class="card__title">{{ job.role }}</h2>
    <p class="meta">{{ job.company }} &middot; {{ job.dates }}</p>
    <ul class="list">
      {% for point in job.highlights %}<li>{{ point }}</li>{% endfor %}
    </ul>
  </li>
{% endfor %}
</ol>
