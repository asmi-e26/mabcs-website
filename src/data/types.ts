export type BlockBase = { id?: string };

export type Block = BlockBase &
  (
    | {
        type: "text";
        heading: string;
        paragraphs: string[];
        scope?: string[];
        cta?: string;
      }
    | { type: "list"; heading: string; items: string[] }
    | {
        type: "cards";
        heading: string;
        items: { title: string; text: string }[];
        columns?: 2 | 3;
      }
    | { type: "chips"; heading: string; items: string[] }
    | {
        type: "steps";
        heading: string;
        items: { title: string; text?: string }[];
      }
    | {
        type: "faq";
        heading?: string;
        items: { q: string; a: string }[];
      }
  );

export type ServicePageContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    h1: string;
    text: string;
    cta: string;
    image: string;
    imageAlt: string;
  };
  anchors?: { label: string; id: string }[];
  blocks: Block[];
  cta: {
    heading: string;
    text?: string;
    button: string;
  };
};