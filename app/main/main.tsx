import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Code2 } from 'lucide-react';
import { Portrait } from './portrait';
import './duo.css';
// import { FeaturedWork } from '../components/featured-work';
import { Socials } from '../components/socials';

type SegmentedViewport = { segments?: readonly DOMRectReadOnly[] | null };

function detectPosture(forceSplit: boolean) {
  if (!forceSplit) {
    const segments = (window as Window & { viewport?: SegmentedViewport }).viewport?.segments
      ?? (window.visualViewport as (VisualViewport & SegmentedViewport) | null)?.segments;
    if (segments?.length === 2) {
      return segments[0].left === segments[1].left ? 'dual-landscape' : 'dual-portrait';
    }

    if (!navigator.maxTouchPoints) return undefined;

    // Android display scaling changes CSS pixels. Compare the spanned panel
    // resolution instead, allowing for the hinge and browser/system bars.
    const { innerWidth, innerHeight, devicePixelRatio } = window;
    const sideBySide = innerWidth > innerHeight;
    const span = (sideBySide ? innerWidth : innerHeight) * devicePixelRatio;
    const cross = (sideBySide ? innerHeight : innerWidth) * devicePixelRatio;
    const matchesDuo = (panelWidth: number, panelHeight: number) => {
      const fullWidth = panelWidth * 2;
      const shortEdge = Math.min(screen.width, screen.height) * devicePixelRatio;
      if (shortEdge > panelHeight + 4) return false;
      return sideBySide
        ? (Math.abs(span - fullWidth) <= 4 || (span >= fullWidth + 56 && span <= fullWidth + 100)) &&
            cross >= panelHeight * 0.65 && cross <= panelHeight + 4
        : Math.abs(cross - panelHeight) <= 4 &&
            span >= fullWidth * 0.75 && span <= fullWidth + 100;
    };
    const isDuo = /Surface Duo/i.test(navigator.userAgent);
    const hasBothPanels = span > 2000 && cross > 1100;
    const long = Math.max(screen.width, screen.height);
    const short = Math.min(screen.width, screen.height);
    const defaultSize = (long === 1114 && short === 720) || (long === 1104 && short === 768);
    const spansScreen = innerWidth >= screen.width * 0.9 && innerHeight >= screen.height * 0.6;
    if (
      !(defaultSize && spansScreen) &&
      !(isDuo && hasBothPanels) &&
      !matchesDuo(1350, 1800) &&
      !matchesDuo(1344, 1892)
    ) {
      return undefined;
    }
  }
  return window.innerWidth > window.innerHeight ? 'dual-portrait' : 'dual-landscape';
}

function useDuoPosture() {
  const [params] = useSearchParams();
  const preview = params.get('duo-posture');
  const [posture, setPosture] = useState<string>();

  useEffect(() => {
    const across = matchMedia('(horizontal-viewport-segments: 2), (spanning: single-fold-vertical)');
    const stacked = matchMedia('(vertical-viewport-segments: 2), (spanning: single-fold-horizontal)');
    const update = () => {
      if (across.matches) setPosture('dual-portrait');
      else if (stacked.matches) setPosture('dual-landscape');
      else setPosture(detectPosture(preview === 'auto'));
    };
    update();
    window.addEventListener('resize', update);
    across.addEventListener('change', update);
    stacked.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      across.removeEventListener('change', update);
      stacked.removeEventListener('change', update);
    };
  }, [preview]);

  return preview === 'single' || preview === 'dual-portrait' || preview === 'dual-landscape'
    ? preview
    : posture;
}

export function Main() {
  const posture = useDuoPosture();
  return (
    <div data-posture={posture} className='hero min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 dark:from-gray-900 dark:via-gray-950 dark:to-gray-950 transition-colors duration-500 motion-reduce:transition-none'>
      <div className='hero-shell max-w-6xl mx-auto px-6 py-16 md:py-24'>
        <header className='text-center'>
          <div className='hero-layout flex flex-col items-center gap-8'>
            <div className='hero-copy max-w-4xl'>
              <div className='hero-brand flex flex-row justify-between'>
                <div className='inline-flex items-center gap-2 mb-6 text-slate-600 dark:text-slate-400'>
                  <Code2 size={20} />
                  <span className='font-display text-sm font-semibold tracking-[0.14em]'>
                    ROLAN.DEV
                  </span>
                </div>
                <div className='inline-flex items-center gap-2 mb-6'>
                  <span className='px-3 py-1 rounded-full rainbow-text font-semibold text-base bg-white dark:bg-gray-800 bg-clip-padding border border-transparent shadow-sm select-none'>
                    <span className='mr-1' role='img' aria-label='pin'>
                      📍
                    </span>
                    denver, co
                  </span>
                </div>
              </div>

              <h1 className='font-display text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight tracking-tight dark:text-slate-100'>
                <span className='sm:whitespace-nowrap'>
                  <span className='hero-intro'>hi, i'm</span> tyler <span className='rainbow-text mx-1'>rolan</span>{' '}
                  corley
                </span>
              </h1>

              <p className='text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed'>
                senior software engineer at LinkedIn building web platforms and
                workflow systems with React and TypeScript. budding
                photographer, aspiring craftsman, and an overall curious human
              </p>

              <Socials />
            </div>

            <div className='hero-art flex-shrink-0'>
              <Portrait />
            </div>
          </div>
        </header>

        {/* Featured work stays off until real project content lands */}
        {/* <FeaturedWork /> */}
      </div>
    </div>
  );
}
