// Turns the Markdown files in content/blog/ into pages, and lists them on the blog's front page.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Marked } from 'marked';

export const SITE = 'https://safepdf.dev';
const REQUIRED = ['title', 'description', 'topic', 'tool', 'published', 'updated', 'related'];

// The order topics appear in on the blog, each with the post that leads it (null until written).
// docs/content-plan.md explains them.
const TOPICS = [
  [
    'Is it safe',
    'What happens to a file you upload, and how to avoid it.',
    'is-it-safe-to-upload-pdfs-online',
  ],
  [
    'Hidden information',
    'What a PDF says about you that you can’t see on the page.',
    'hidden-information-in-pdfs',
  ],
  ['Smaller PDFs', 'Getting a file under the limit without ruining it.', 'why-is-my-pdf-so-large'],
  [
    'Pages and files',
    'Joining, splitting and rearranging, on any device.',
    'combine-pdfs-without-adobe',
  ],
  [
    'Signatures and forms',
    'What you can and can’t change once a PDF is signed.',
    'edit-a-signed-pdf',
  ],
  ['Photos and scans', 'From paper or your camera to a tidy PDF.', null],
];

const TOOLS = {
  compress: ['Compress a PDF', 'Make it smaller on your own device.'],
  merge: ['Merge PDFs', 'Join files into one on your own device.'],
  split: ['Split a PDF', 'Take out the pages you need on your own device.'],
  organize: ['Organize a PDF', 'Reorder, rotate or delete pages on your own device.'],
  images: ['Turn images into a PDF', 'Put photos or scans in one file on your own device.'],
};

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const formatDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

const marked = new Marked({
  renderer: {
    heading({ tokens, depth, text }) {
      return `<h${depth} id="${slugify(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
  },
});

function toHtml(markdown) {
  return marked
    .parse(markdown)
    .replaceAll('&#39;', '’')
    .replace(/&quot;(.*?)&quot;/g, '“$1”')
    .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>');
}

export function parsePost(slug, source) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${slug}: the details between --- lines are missing`);
  const post = Object.fromEntries(
    match[1].split('\n').map((line) => {
      const colon = line.indexOf(':');
      return [
        line.slice(0, colon).trim(),
        line
          .slice(colon + 1)
          .trim()
          .replaceAll("'", '’'),
      ];
    }),
  );
  for (const key of REQUIRED) if (!post[key]) throw new Error(`${slug}: “${key}” is missing`);
  if (!TOPICS.some(([name]) => name === post.topic)) throw new Error(`${slug}: unknown topic`);
  if (!TOOLS[post.tool]) throw new Error(`${slug}: unknown tool`);
  return { ...post, slug, related: post.related.split(/\s*,\s*/), html: toHtml(match[2]) };
}

export const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;

// The social image every page uses unless a post names its own cover.
const SOCIAL = {
  image: `${SITE}/icons/social.png`,
  imageAlt: 'The Safe PDF tool to compress, merge, split and organize PDFs',
};

function page(
  shell,
  {
    title,
    description,
    url,
    ogType = 'website',
    head = '',
    main,
    image = SOCIAL.image,
    imageAlt = SOCIAL.imageAlt,
  },
) {
  const values = {
    title: escapeHtml(title),
    description: escapeHtml(description),
    url,
    ogType,
    image,
    imageAlt: escapeHtml(imageAlt),
  };
  return shell
    .replace(/\{\{(title|description|url|ogType|image|imageAlt)\}\}/g, (_, key) => values[key])
    .replace('{{head}}', () => head)
    .replace('{{main}}', () => main);
}

const list = (posts, level) =>
  `<ul class="post-list">${posts
    .map(
      ({ slug, title, description }) => `<li><a class="post-card" href="/blog/${slug}">
<h${level}>${escapeHtml(title)}</h${level}><p>${escapeHtml(description)}</p></a></li>`,
    )
    .join('\n')}</ul>`;

function postPage(shell, post, posts) {
  const url = `${SITE}/blog/${post.slug}`;
  const [toolTitle, toolText] = TOOLS[post.tool];
  const related = post.related.map((slug) => {
    const found = posts.find((other) => other.slug === slug);
    if (!found) throw new Error(`${post.slug}: there is no related post “${slug}”`);
    return found;
  });
  const author = {
    '@type': 'Person',
    '@id': `${SITE}/about#utkarsh`,
    name: 'Utkarsh Singhai',
    url: `${SITE}/about`,
  };
  const image = post.image ? `${SITE}${post.image}` : SOCIAL.image;
  const updated =
    post.updated === post.published
      ? ''
      : ` · Updated <time datetime="${post.updated}">${formatDate(post.updated)}</time>`;

  return page(shell, {
    title: `${post.title} | Safe PDF`,
    description: post.description,
    url,
    ogType: 'article',
    image,
    imageAlt: post.imageAlt || SOCIAL.imageAlt,
    head: [
      `<meta property="article:published_time" content="${post.published}" />`,
      `<meta property="article:modified_time" content="${post.updated}" />`,
      jsonLd({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.published,
            dateModified: post.updated,
            articleSection: post.topic,
            image,
            mainEntityOfPage: url,
            author,
            publisher: author,
            isPartOf: { '@id': `${SITE}/#website` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE}/blog` },
              { '@type': 'ListItem', position: 2, name: post.title, item: url },
            ],
          },
        ],
      }),
    ].join('\n    '),
    main: `<main id="main" class="article">
<article class="prose">
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/blog">Blog</a> <span aria-hidden="true">/</span> <a href="/blog#${slugify(post.topic)}">${escapeHtml(post.topic)}</a></nav>
<h1>${escapeHtml(post.title)}</h1>
<p class="byline">By <a href="/about">Utkarsh Singhai</a> · <time datetime="${post.published}">${formatDate(post.published)}</time>${updated}</p>
${post.html}</article>
<aside class="tool-callout" aria-label="Try the tool"><div><p class="callout-title">${toolTitle}</p><p>${toolText} No upload, no account.</p></div><a class="btn btn-lime" href="/${post.tool}">Open the tool</a></aside>
<section class="related" aria-labelledby="related-title"><h2 id="related-title">Read next</h2>${list(related, 3)}</section>
</main>`,
  });
}

function indexPage(shell, posts) {
  const topics = TOPICS.map(([name, text, lead]) => [
    name,
    text,
    posts
      .filter(({ topic }) => topic === name)
      .sort((a, b) => (b.slug === lead) - (a.slug === lead)),
  ]).filter(([, , found]) => found.length > 0);

  return page(shell, {
    title: 'Guides to handling PDFs privately | Safe PDF blog',
    description:
      'Plain guides to working with PDFs without giving them away. What’s safe to upload, what a PDF reveals and how to shrink, join and split files.',
    url: `${SITE}/blog`,
    head: jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE}/blog#blog`,
      name: 'Safe PDF blog',
      url: `${SITE}/blog`,
      isPartOf: { '@id': `${SITE}/#website` },
      blogPost: posts.map(({ slug, title, published }) => ({
        '@type': 'BlogPosting',
        headline: title,
        url: `${SITE}/blog/${slug}`,
        datePublished: published,
      })),
    }),
    main: `<main id="main" class="article blog-index">
<h1>Handling PDFs <span class="hl">privately</span></h1>
<p class="lead">Guides to getting PDF jobs done without handing your documents to anyone.</p>
${topics
  .map(
    ([name, text, found]) => `<section aria-labelledby="${slugify(name)}">
<h2 id="${slugify(name)}">${name}</h2><p class="topic-text">${text}</p>
${list(found, 3)}</section>`,
  )
  .join('\n')}
</main>`,
  });
}

/** Writes the blog into dist/ and returns its posts. */
export async function buildBlog(root, dist) {
  const source = path.join(root, 'content/blog');
  const files = (await readdir(source)).filter((file) => file.endsWith('.md')).sort();
  const posts = await Promise.all(
    files.map(async (file) =>
      parsePost(path.basename(file, '.md'), await readFile(path.join(source, file), 'utf8')),
    ),
  );
  const shell = await readFile(path.join(root, 'content/shell.html'), 'utf8');

  await mkdir(path.join(dist, 'blog'), { recursive: true });
  await writeFile(path.join(dist, 'blog.html'), indexPage(shell, posts));
  for (const post of posts) {
    await writeFile(path.join(dist, 'blog', `${post.slug}.html`), postPage(shell, post, posts));
  }
  return posts;
}
