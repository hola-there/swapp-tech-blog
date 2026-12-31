/* A product's story borrows that product's look at the top of the page,
   and ends with links to that product.
   Give the post the product's tag in Ghost and both follow by themselves.
   To add a product: copy a block. The name in quotes is the tag, in small letters.
   look is the look's name in 1-looks.css. */
const PRODUCTS = {
  "staticghost": {
    name: "StaticGhost",
    look: "staticghost",
    links: [
      ["Visit StaticGhost", "https://staticghost.swapp.solutions"],
      ["Read the case study", "https://swapp.solutions/staticghost.html"],
      ["Report a problem on GitHub", "https://github.com/Swapp-Technologies-LLC/staticGhost/issues"]
    ]
  },
  "fragile-ish": {
    name: "Fragile-ish",
    look: "fragile-ish",
    links: [
      ["Play Fragile-ish", "https://fragile-ish.com"],
      ["Read the case study", "https://swapp.solutions/fragile_ish.html"]
    ]
  },
  "egalilo": {
    name: "Egalilo",
    look: "egalilo",
    links: [
      ["Visit Egalilo", "https://egalilo.com"],
      ["Read the case study", "https://swapp.solutions/egalilo.html"]
    ]
  }
};

const tagsOf = (post) => (post.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean);
const productOf = (post) => tagsOf(post).map((tag) => PRODUCTS[tag.toLowerCase()]).find(Boolean);
const lookOf = (post) => productOf(post)?.look || "swapp";
const fileOf = (address) => address.split("/").pop().replace(/\.html$/, "");

{
  const here = fileOf(location.pathname);
  const post = (window.SEARCH_INDEX || []).find((item) => fileOf(item.url) === here);
  const product = post && productOf(post);
  if (post) document.documentElement.dataset.look = lookOf(post);

  if (product?.links.length) document.addEventListener("DOMContentLoaded", () => {
    const block = document.querySelector(".product");
    if (!block) return;
    block.querySelector("h2").textContent = product.name;
    for (const [words, address] of product.links) {
      const link = document.createElement("a");
      link.textContent = words;
      link.href = address;
      block.querySelector("p").append(link);
    }
    block.hidden = false;
  });
}

/* "Questions or ideas? Email us." goes straight after the article's words */
document.addEventListener("DOMContentLoaded", () => {
  const line = document.querySelector(".ask");
  if (line) document.querySelector(".post-body")?.after(line);
});
