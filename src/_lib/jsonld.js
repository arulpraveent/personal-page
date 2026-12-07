// JSON-LD structured data (schema.org) for each page type.
// Search engines and LLM crawlers read this alongside the visible HTML.

const abs = (site, path = "/") => new URL(path, site.url).href;
const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : undefined);
export const plain = (html = "") => String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const clean = (o) => JSON.parse(JSON.stringify(o)); // drops undefined fields

const personId = (site) => abs(site, "/#person");

export function person(site) {
  return {
    "@type": "Person",
    "@id": personId(site),
    name: site.name,
    url: abs(site),
    jobTitle: site.jobTitle,
    description: site.description,
    image: site.photo ? abs(site, site.photo) : undefined,
    address: { "@type": "PostalAddress", addressLocality: site.city },
    sameAs: [site.links.github, site.links.linkedin].filter(Boolean),
  };
}

const crumbs = (site, trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(site, path) })),
});

function playlistLd(playlist) {
  if (!playlist.id) return undefined;
  const tracks = playlist.tracks.filter((t) => t.title);
  return {
    "@type": "MusicPlaylist",
    name: playlist.name || undefined,
    url: `https://music.youtube.com/playlist?list=${playlist.id}`,
    numTracks: playlist.count || undefined,
    track: tracks.map((t) => ({ "@type": "MusicRecording", name: t.title, byArtist: t.artist ? { "@type": "MusicGroup", name: t.artist } : undefined })),
  };
}

export function home(site, playlist) {
  return clean({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": abs(site, "/#website"), url: abs(site), name: site.name, inLanguage: site.lang, author: { "@id": personId(site) } },
      { "@type": "ProfilePage", url: abs(site), mainEntity: { "@id": personId(site) } },
      person(site),
      ...(playlist.playlists || []).map(playlistLd),
    ].filter(Boolean),
  });
}

export function post(site, data, book) {
  const url = abs(site, data.page.url);
  return clean({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: data.title,
        description: data.summary,
        image: data.cover ? abs(site, data.cover) : undefined,
        datePublished: iso(data.page.date),
        dateModified: iso(data.updated instanceof Date ? data.updated : data.page.date),
        url,
        mainEntityOfPage: url,
        inLanguage: site.lang,
        keywords: (data.topics || []).join(", ") || undefined,
        author: { "@id": personId(site) },
        publisher: { "@id": personId(site) },
        about: book ? { "@type": "Book", name: book.data.title, author: { "@type": "Person", name: book.data.author }, url: abs(site, `/library/#${book.page.fileSlug}`) } : undefined,
      },
      person(site),
      crumbs(site, [["Home", "/"], ["Writing", "/blog/"], [data.title, data.page.url]]),
    ],
  });
}

export function blog(site, posts) {
  return clean({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: `Writing · ${site.name}`,
        url: abs(site, "/blog/"),
        author: { "@id": personId(site) },
        blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.data.title, url: abs(site, p.url), datePublished: iso(p.date), description: p.data.summary })),
      },
      person(site),
      crumbs(site, [["Home", "/"], ["Writing", "/blog/"]]),
    ],
  });
}

export function library(site, books, postsFor) {
  return clean({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `Library · ${site.name}`,
        url: abs(site, "/library/"),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: books.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Book",
              name: b.data.title,
              author: { "@type": "Person", name: b.data.author },
              url: abs(site, `/library/#${b.page.fileSlug}`),
              review: plain(b.content)
                ? { "@type": "Review", author: { "@id": personId(site) }, reviewBody: plain(b.content), datePublished: b.data.finished || undefined }
                : undefined,
              subjectOf: postsFor(b).map((p) => ({ "@type": "BlogPosting", headline: p.data.title, url: abs(site, p.url) })),
            },
          })),
        },
      },
      person(site),
      crumbs(site, [["Home", "/"], ["Library", "/library/"]]),
    ],
  });
}

// Safe to drop inside <script type="application/ld+json">.
export const toScript = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");
