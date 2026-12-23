const content = document.querySelector("#article-content");
const toc = document.querySelector(".post-toc");
const headings = [...content.querySelectorAll("h2, h3")].filter((heading) => heading.textContent.trim());

if (headings.length >= 3) {
  const list = toc.querySelector("ol");
  const usedIds = new Set([...document.querySelectorAll("[id]")].map((element) => element.id));

  for (const [index, heading] of headings.entries()) {
    if (!heading.id) {
      const base = heading.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
      let id = base || `section-${index + 1}`;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${base || "section"}-${suffix++}`;
      }
      heading.id = id;
      usedIds.add(id);
    }

    const item = document.createElement("li");
    item.classList.toggle("toc-subheading", heading.tagName === "H3");
    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent.trim();
    item.append(link);
    list.append(item);
  }

  toc.hidden = false;
}
