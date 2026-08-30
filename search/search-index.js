
window.SEARCH_INDEX = [
  {
    "id": "building-an-automated-rate-limit-free-github-changelog-for-static-sites-using-github-actions",
    "title": "Building an Automated, Rate-Limit-Free GitHub Changelog for Static Sites Using GitHub Actions",
    "url": "./building-an-automated-rate-limit-free-github-changelog-for-static-sites-using-github-actions.html",
    "excerpt": "As developers managing modern web portfolios, agency sites, or open-source software, keeping visitors updated on what we are building is crucial. However, manually writing release notes for every code update is tedious—and third-party changelog SaaS widgets often come with monthly fees, unwanted branding, or invasive tracking scripts.\n\nWhen building out the digital platforms for SWAPP Technologies and ¡Hola from Ola!, I wanted an automated, self-hosted activity changelog that would aggregate pub",
    "tags": ""
  },
  {
    "id": "how-i-finally-automated-my-ghost-to-static-blog-workflow-after-5-years-of-trying",
    "title": "How I Finally Automated My Ghost-to-Static Blog Workflow (After 5 Years of Trying)",
    "url": "./how-i-finally-automated-my-ghost-to-static-blog-workflow-after-5-years-of-trying.html",
    "excerpt": "Blogging in the modern web era presents a classic developer dilemma: Do you pay $9-$25+ per month to host a dynamic CMS like Ghost, or do you sacrifice the world-class Ghost writing experience for a pure static site generator like Jekyll, Hugo, or Astro?\n\nFor a long time, the answer was a compromise. But today, we are officially open-sourcing StaticGhost—a desktop suite designed to run Ghost locally via Docker and export your posts to 100% free, SEO-optimized static HTML pages.\n\nHere is the stor",
    "tags": ""
  },
  {
    "id": "coming-soon",
    "title": "Coming soon",
    "url": "./coming-soon.html",
    "excerpt": "This is Swapp Tech Blog, a brand new site by Ola Bamisaiye that's just getting started. Things will be up and running here shortly, but you can subscribe in the meantime if you'd like to stay up to date and receive emails when new content is published!",
    "tags": "News"
  }
];

function performSearch(query) {
  if (!query || query.trim() === '') return [];
  const q = query.toLowerCase();
  return window.SEARCH_INDEX.filter(item => 
    item.title.toLowerCase().includes(q) || 
    item.excerpt.toLowerCase().includes(q) ||
    item.tags.toLowerCase().includes(q)
  );
}
