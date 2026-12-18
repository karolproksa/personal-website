import React from "react";
import Link from "next/link";
import { H1 } from "./BlogComponents";

type Props = React.PropsWithChildren<{
  className?: string;
}>;

// The centred reading column of an article page, opening with a link home. Everything before
// the first H1 is the article's header; each H1 then opens a <section> that holds what follows it.
const Container = (props: Props) => {
  const groups: React.ReactNode[][] = [[]];
  React.Children.forEach(props.children, (child) => {
    if (React.isValidElement(child) && child.type === H1) groups.push([]);
    groups[groups.length - 1].push(child);
  });
  const [head, ...sections] = groups;

  return (
    <main className={["article", props.className].filter(Boolean).join(" ")}>
      <header>
        <Link href="/" className="article__home">
          Karol Proksa
        </Link>
        {React.Children.toArray(head)}
      </header>
      {sections.map((children, i) => (
        <section key={i}>{React.Children.toArray(children)}</section>
      ))}
    </main>
  );
};

export default Container;
