/* The list of articles on the first page: search, topics and rows. */
{
  const posts = window.SEARCH_INDEX || [];
  const list = document.getElementById("list");
  const search = document.getElementById("search");
  const topics = document.querySelector(".tags");
  const none = document.querySelector(".none");
  const names = [...new Set(posts.flatMap(tagsOf))];
  let topic = "";

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  const rows = posts.map((post) => {
    const row = make("li");
    row.dataset.look = lookOf(post);
    const words = make("div");
    const link = make("a", "", post.title);
    link.href = post.url;
    const title = make("h2");
    title.append(link);
    const about = make("p", "about", tagsOf(post).join(", "));
    words.append(title, about);
    row.append(words, make("p", "excerpt", post.excerpt));
    list.append(row);
    return { post, row, about, text: [post.title, post.excerpt, post.tags].join(" ").toLowerCase() };
  });

  const show = () => {
    const wanted = search.value.trim().toLowerCase();
    let found = 0;
    for (const { post, row, text } of rows) {
      row.hidden = !text.includes(wanted) || (topic !== "" && !tagsOf(post).includes(topic));
      if (!row.hidden) found += 1;
    }
    none.textContent = found ? "" : "No articles match. Try a different word or topic.";
    for (const button of topics.children) button.setAttribute("aria-pressed", String(button.value === topic));
  };

  // One topic is not a choice, so the buttons wait for a second one.
  if (names.length > 1) {
    for (const name of ["", ...names]) {
      const button = make("button", "", name || "All");
      button.type = "button";
      button.value = name;
      button.addEventListener("click", () => { topic = name; show(); });
      topics.append(button);
    }
  }
  search.addEventListener("input", show);
  show();

  // Dates come from the RSS feed. Without it, the list still works.
  fetch("rss.xml").then((answer) => answer.text()).then((text) => {
    const feed = new DOMParser().parseFromString(text, "text/xml");
    for (const item of feed.querySelectorAll("item")) {
      const match = rows.find(({ post }) => fileOf(post.url) === fileOf(item.querySelector("link").textContent.trim()));
      const date = new Date(item.querySelector("pubDate").textContent);
      if (!match || Number.isNaN(date.getTime())) continue;
      const day = date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      match.about.textContent = [day, ...tagsOf(match.post)].join(", ");
    }
  }).catch(() => {});
}
