<section class="block" id="publications">
  <div class="section-head">
    <h2>Publications</h2>
    <button type="button" class="view-toggle" aria-label="Toggle publication figures" aria-pressed="true">
      {% include icon.html name="Layers" %}<span>Hide figures</span>
    </button>
  </div>
  {% for paper in site.data.publications.main %}
    {% assign url = paper.page | default: paper.pdf | default: paper.code %}
    <article class="pub"{% if paper.id %} id="{{ paper.id }}"{% endif %}>
      {% include figure.html item=paper %}
      <div class="pub-text">
        <div class="venue">{{ paper.conference }}</div>
        <h3><a href="{{ url }}" target="_blank" rel="noopener">{{ paper.title | escape }}</a></h3>
        <p class="authors">{{ paper.authors }}</p>
        {% include resources.html item=paper %}
      </div>
    </article>
  {% endfor %}
</section>
