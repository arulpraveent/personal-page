// Applies to every essay mounted at src/blog/posts/ (see scripts/mount-content.sh
// and src/_lib/posts.js for how a folder becomes a post).
export default {
  layout: "layouts/post.njk",
  tags: ["posts"],
  pageType: "post",
  // Published on the day it was first committed to the writing repo; date: in front matter overrides.
  date: "first commit",
  permalink: (data) => `/blog/${data.page.fileSlug}/`,
};
