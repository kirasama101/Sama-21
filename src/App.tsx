import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import Starfield from './components/Starfield';
import OpeningView from './components/OpeningView';
import LetterView from './components/LetterView';

type GatewayStage = 'opening' | 'exiting-opening' | 'letter' | 'exiting-letter';

const EXIT_TRANSITION_MS = 420;

export function App() {
  const [stage, setStage] = useState<GatewayStage>('opening');
  const [starsPaused, setStarsPaused] = useState(false);
  const openingHeadingRef = useRef<HTMLHeadingElement>(null);
  const letterHeadingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusOpeningRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title =
      stage === 'letter' || stage === 'exiting-letter'
        ? 'A Note for 22 — For Sama'
        : 'One Year Later — For Sama';
  }, [stage]);

  useEffect(() => {
    if (stage === 'letter') {
      letterHeadingRef.current?.focus();
    } else if (stage === 'opening' && shouldFocusOpeningRef.current) {
      shouldFocusOpeningRef.current = false;
      openingHeadingRef.current?.focus();
    }
  }, [stage]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const transitionToStage = (
    exitingStage: 'exiting-opening' | 'exiting-letter',
    nextStage: 'opening' | 'letter'
  ) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setStage(nextStage);
      return;
    }

    setStage(exitingStage);
    exitTimerRef.current = window.setTimeout(() => {
      setStage(nextStage);
      exitTimerRef.current = null;
    }, EXIT_TRANSITION_MS);
  };

  const handleRevealLetter = () => {
    if (stage !== 'opening') return;
    transitionToStage('exiting-opening', 'letter');
  };

  const handleReturnToOpening = () => {
    if (stage !== 'letter') return;
    shouldFocusOpeningRef.current = true;
    transitionToStage('exiting-letter', 'opening');
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-midnight-950 text-ivory-100">
      <Starfield paused={starsPaused} />

      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        <header
          className="flex items-center justify-end px-4 pt-4 sm:px-8 sm:pt-6"
          style={{
            paddingTop: 'max(1rem, env(safe-area-inset-top))',
          }}
        >
          <button
            type="button"
            onClick={() => setStarsPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full px-3.5 py-2 font-sans text-xs tracking-wide text-lavender-200/80 transition-colors hover:text-ivory-100"
          >
            {starsPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{starsPaused ? 'Play stars' : 'Pause stars'}</span>
          </button>
        </header>

        <main
          className="flex flex-1 items-center justify-center px-5 pb-16 pt-6 sm:px-8 sm:pb-20"
          style={{
            paddingBottom: 'max(3.5rem, env(safe-area-inset-bottom))',
          }}
        >
          {stage === 'letter' || stage === 'exiting-letter' ? (
            <LetterView
              headingRef={letterHeadingRef}
              isExiting={stage === 'exiting-letter'}
              onReturn={handleReturnToOpening}
            />
          ) : (
            <OpeningView
              headingRef={openingHeadingRef}
              isExiting={stage === 'exiting-opening'}
              onReveal={handleRevealLetter}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
