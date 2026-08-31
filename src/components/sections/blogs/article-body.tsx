import { Fragment } from "react";
import type { BlogBlock } from "@/lib/blogs";

/**
 * Renders the `body` array of a post's JSON. Three block types cover the
 * design: a small bold heading, a paragraph and a bulleted list.
 *
 * Inside a paragraph a newline becomes a line break, so an author can force a
 * break without splitting the text into two blocks. Everything is rendered as
 * text — no HTML is interpreted — so a post file cannot inject markup.
 */
function Paragraph({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <p className="mt-3 text-[15px] leading-[21px] text-grey-2">
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </p>
  );
}

export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="mt-9">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={i}
                className="mt-2.5 text-base font-semibold text-black-2 first:mt-0"
              >
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="mt-3 space-y-3 ps-2.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="relative ps-3.5 text-[15px] leading-[21px] text-grey-2 before:absolute before:top-[9px] before:left-0 before:size-[3px] before:rounded-full before:bg-grey-2 before:content-['']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );
          default:
            return <Paragraph key={i} text={block.text} />;
        }
      })}
    </div>
  );
}
