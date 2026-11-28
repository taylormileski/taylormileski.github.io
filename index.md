---
layout: default
title: Taylor Mileski
permalink: /
screen: home
---
<section class="home">
  <div class="home__stage">
    <p class="bubble" role="note">Hi! I'm Taylor's pet. Press a button below to explore!</p>
    <div class="home__pet">
      {% include pet.html %}
      <svg class="heart heart--1" aria-hidden="true" focusable="false"><use href="#i-heart"/></svg>
      <svg class="heart heart--2" aria-hidden="true" focusable="false"><use href="#i-heart"/></svg>
    </div>
    <div class="ground" aria-hidden="true"></div>
  </div>
  <h1 class="home__name">Taylor Mileski</h1>
  <p class="home__role"><strong>Social Strategy Lead</strong></p>
  <p class="home__bio">{{ site.description | strip | normalize_whitespace }}</p>
</section>
