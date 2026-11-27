import { CSSProperties, RefObject } from 'react';
import { GATEWAY_COPY, NEW_BIRTHDAY_URL } from '../config';

interface LetterViewProps {
  headingRef: RefObject<HTMLHeadingElement>;
  isExiting: boolean;
  onReturn: () => void;
}

export default function LetterView({
  headingRef,
  isExiting,
  onReturn,
}: LetterViewProps) {
  const { eyebrow, paragraphs, ctaLabel } = GATEWAY_COPY.letter;

  return (
    <section
      className={`mx-auto flex w-full max-w-xl flex-col items-center ${
        isExiting ? 'stage-exit' : 'stage-enter'
      }`}
    >
      <article className="letter-card relative w-full rounded-2xl border border-champagne-300/35 bg-midnight-900/75 px-6 py-9 shadow-[0_24px_80px_rgba(3,6,18,0.65)] backdrop-blur-xl sm:px-12 sm:py-12">
        {/* Subtle top hairline shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-champagne-300/50 to-transparent"
        />

        <div className="mb-7 flex flex-col items-center text-center sm:mb-8">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-sans text-xs font-normal uppercase tracking-[0.24em] text-champagne-300/90 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-300 focus-visible:outline-offset-4 sm:text-[0.8125rem]"
          >
            {eyebrow}
          </h1>
          <div
            aria-hidden="true"
            className="mt-4 h-px w-10 bg-gradient-to-r from-transparent via-champagne-400/45 to-transparent"
          />
        </div>

        <div className="mx-auto max-w-[46ch] space-y-5 text-center sm:space-y-6">
          {paragraphs.map((line, index) => (
            <p
              key={line}
              className={`stagger-item letter-prose ${
                index === paragraphs.length - 1
                  ? 'pt-1 italic text-champagne-300/95'
                  : 'text-ivory-100/95'
              }`}
              style={
                {
                  '--stagger-delay': `${180 + index * 180}ms`,
                } as CSSProperties
              }
            >
              {line}
            </p>
          ))}
        </div>

        <div
          className="stagger-item mt-9 flex justify-center sm:mt-11"
          style={{ '--stagger-delay': '720ms' } as CSSProperties}
        >
          <a
            href={NEW_BIRTHDAY_URL}
            className="gateway-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-champagne-300/55 bg-champagne-400/15 px-7 py-3.5 text-center font-sans text-sm font-normal tracking-wide text-ivory-100 sm:px-8 sm:text-[0.9375rem]"
          >
            <span>{ctaLabel}</span>
            <span aria-hidden="true" className="cta-arrow text-champagne-300">
              →
            </span>
          </a>
        </div>
      </article>

      <button
        type="button"
        onClick={onReturn}
        className="stagger-item mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 font-sans text-xs tracking-wider text-lavender-200/80 transition-colors hover:text-ivory-100"
        style={{ '--stagger-delay': '860ms' } as CSSProperties}
      >
        <span aria-hidden="true" className="mr-1.5">
          ←
        </span>
        Read from the beginning
      </button>
    </section>
  );
}
