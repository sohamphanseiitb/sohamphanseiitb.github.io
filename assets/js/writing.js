const filters = document.querySelector("[data-article-filters]");
const search = document.querySelector("#article-search");
const topic = document.querySelector("#article-topic");
const articles = [...document.querySelectorAll("#article-list .article-item")];
const count = document.querySelector("#article-count");
const empty = document.querySelector("#article-empty");
const groups = [...document.querySelectorAll("[data-archive-group]")];

const searchableArticles = articles.map((element) => ({
  element,
  topic: element.dataset.topic,
  text: `${element.textContent} ${element.dataset.summary}`.toLowerCase().replace(/\s+/g, " "),
}));

function filterArticles() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let visible = 0;

  for (const article of searchableArticles) {
    const matchesTopic = !topic.value || article.topic === topic.value;
    const matchesQuery = terms.every((term) => article.text.includes(term));
    const matches = matchesTopic && matchesQuery;
    article.element.hidden = !matches;
    visible += Number(matches);
  }

  for (const group of groups) {
    group.hidden = !group.querySelector(".article-item:not([hidden])");
  }

  count.textContent = `${visible} ${visible === 1 ? "article" : "articles"}`;
  empty.hidden = visible > 0;
}

filters.hidden = false;
search.addEventListener("input", filterArticles);
topic.addEventListener("change", filterArticles);
window.addEventListener("pageshow", filterArticles);
