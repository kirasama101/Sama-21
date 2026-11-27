import { CSSProperties, RefObject } from 'react';
import { GATEWAY_COPY } from '../config';

interface OpeningViewProps {
  headingRef: RefObject<HTMLHeadingElement>;
  isExiting: boolean;
  onReveal: () => void;
}

export default function OpeningView({
  headingRef,
  isExiting,
  onReveal,
}: OpeningViewProps) {
  const { eyebrow, titleLineOne, titleLineTwo, secondaryLine, ctaLabel } =
    GATEWAY_COPY.opening;

  return (
    <section
      className={`mx-auto flex w-full max-w-2xl flex-col items-center text-center ${
        isExiting ? 'stage-exit' : 'stage-enter'
      }`}
    >
      {/* Delicate celestial ornament */}
      <div
        aria-hidden="true"
        className="stagger-item mb-7 flex items-center gap-3.5 text-champagne-400/75"
        style={{ '--stagger-delay': '60ms' } as CSSProperties}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-champagne-400/50 sm:w-12" />
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
        </svg>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-champagne-400/50 sm:w-12" />
      </div>

      <p
        className="stagger-item mb-5 font-sans text-xs font-normal uppercase tracking-[0.26em] text-lavender-300/85 sm:text-[0.8125rem]"
        style={{ '--stagger-delay': '140ms' } as CSSProperties}
      >
        {eyebrow}
      </p>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="stagger-item gateway-title mb-6 font-normal text-ivory-100 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-300 focus-visible:outline-offset-4"
        style={{ '--stagger-delay': '240ms' } as CSSProperties}
      >
        <span className="block italic text-lavender-200/95">{titleLineOne}</span>
        <span className="mt-1.5 block font-medium text-ivory-100 sm:mt-2">
          {titleLineTwo}
        </span>
      </h1>

      <p
        className="stagger-item gateway-subtitle mb-11 max-w-md font-light tracking-wide text-lavender-200/90 sm:mb-12"
        style={{ '--stagger-delay': '380ms' } as CSSProperties}
      >
        {secondaryLine}
      </p>

      <div
        className="stagger-item"
        style={{ '--stagger-delay': '520ms' } as CSSProperties}
      >
        <button
          type="button"
          onClick={onReveal}
          className="gateway-button inline-flex min-h-[48px] items-center justify-center rounded-full border border-champagne-300/50 bg-midnight-900/75 px-7 py-3.5 font-sans text-sm font-normal tracking-wide text-ivory-100 backdrop-blur-md sm:px-9 sm:text-[0.9375rem]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
