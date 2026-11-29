---
layout: page
title: Projects
permalink: /projects/
screen: projects
description: Selected projects by Taylor Mileski.
---
{% for project in site.data.projects %}
<section class="card">
  <h2 class="card__title">
    {% if project.url %}<a href="{{ project.url }}">{{ project.title }}</a>{% else %}{{ project.title }}{% endif %}
  </h2>
  {% if project.placeholder %}<p class="badge" role="note">&#9998; Placeholder &ndash; edit me</p>{% endif %}
  {{ project.summary | markdownify }}
  {% if project.highlights %}
  <ul class="list">
    {% for point in project.highlights %}<li>{{ point | markdownify | remove: '<p>' | remove: '</p>' }}</li>{% endfor %}
  </ul>
  {% endif %}
  {% if project.tags %}
  <ul class="tags" aria-label="Tags">
    {% for tag in project.tags %}<li>{{ tag }}</li>{% endfor %}
  </ul>
  {% endif %}
</section>
{% endfor %}
<p class="note">Edit these cards in <code>_data/projects.yml</code>.</p>
