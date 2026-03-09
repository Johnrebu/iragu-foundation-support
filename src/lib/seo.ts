type SeoMeta = {
  title: string;
  description: string;
};

const upsertMeta = (selector: string, create: () => HTMLMetaElement, content: string) => {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = create();
    document.head.appendChild(tag);
  }
  tag.content = content;
};

export const setSeoMeta = ({ title, description }: SeoMeta) => {
  document.title = title;

  upsertMeta(
    'meta[name="description"]',
    () => {
      const meta = document.createElement("meta");
      meta.name = "description";
      return meta;
    },
    description,
  );

  upsertMeta(
    'meta[property="og:title"]',
    () => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      return meta;
    },
    title,
  );

  upsertMeta(
    'meta[property="og:description"]',
    () => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      return meta;
    },
    description,
  );
};
