---
layout: page
title: Diary
permalink: /diary/
screen: diary
description: Diary entries and notes from Taylor Mileski.
---
{% if site.posts.size > 0 %}
<ul class="entries">
  {% for post in site.posts %}
  <li class="entries__item">
    <p class="meta"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time></p>
    <h2 class="card__title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
    {% if post.placeholder %}<p class="badge" role="note">&#9998; Placeholder &ndash; edit me</p>{% endif %}
    <p>{{ post.excerpt | strip_html | strip | truncate: 110 }}</p>
  </li>
  {% endfor %}
</ul>
{% else %}
<p>No entries yet. Check back soon!</p>
{% endif %}
<p class="note"><a href="{{ '/feed.xml' | relative_url }}">Subscribe via RSS</a></p>
