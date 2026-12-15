<section class="block" id="experience">
  <div class="section-head"><h2>Experience</h2></div>
  {% for job in site.data.experience.main %}
    <article class="job">
      <img src="{{ job.image }}" alt="" loading="lazy">
      <div>
        <div class="job-label">
          <h3><a href="{{ job.page }}" target="_blank" rel="noopener">{{ job.title | escape }}{% include icon.html name="ArrowUpRight" %}</a></h3>
          <time>{{ job.time }}</time>
        </div>
        <p>{{ job.description }}</p>
      </div>
    </article>
  {% endfor %}
</section>
