---
layout: page
title: Experience
permalink: /experience/
screen: experience
description: Work experience and resume for Taylor Mileski, social strategy professional.
---
<p class="lead">8 years in social strategy across technology and entertainment.</p>

<ol class="timeline">
{% for job in site.data.experience %}
  <li class="timeline__item">
    <h2 class="card__title">{{ job.role }}</h2>
    <p class="meta">{{ job.company }} &middot; {{ job.dates }}</p>
    {% if job.placeholder %}<p class="badge" role="note">&#9998; Placeholder &ndash; edit me</p>{% endif %}
    <ul class="list">
      {% for point in job.highlights %}<li>{{ point }}</li>{% endfor %}
    </ul>
  </li>
{% endfor %}
</ol>
<p class="note">Edit these entries in <code>_data/experience.yml</code>.</p>
