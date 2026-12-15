<section class="block" id="projects">
  <div class="section-head"><h2>Projects</h2></div>
  {% for project in site.data.projects.main %}
    {% assign url = project.page | default: project.pdf | default: project.code | default: project.video %}
    <article class="project">
      {% include figure.html item=project %}
      <div>
        <h3><a href="{{ url }}" target="_blank" rel="noopener">{{ project.title | escape }}</a></h3>
        <p>{{ project.description }}</p>
        {% if project.language %}<p class="language">Language · {{ project.language }}</p>{% endif %}
        {% include resources.html item=project %}
      </div>
    </article>
  {% endfor %}
</section>
