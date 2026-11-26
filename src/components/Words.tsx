import { Fragment } from 'react';

/** Splits text into word spans so GSAP can stagger them; spacing stays natural. */
export default function Words({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="w">{word}</span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}
