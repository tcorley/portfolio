import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Code2 } from 'lucide-react';
import { Portrait } from './portrait';
import './duo.css';
// import { FeaturedWork } from '../components/featured-work';
import { Socials } from '../components/socials';

function useDuoPosture() {
  const [params] = useSearchParams();
  const preview = params.get('duo-posture');
  const [posture, setPosture] = useState<string>();

  useEffect(() => {
    const across = matchMedia('(horizontal-viewport-segments: 2), (spanning: single-fold-vertical)');
    const stacked = matchMedia('(vertical-viewport-segments: 2), (spanning: single-fold-horizontal)');
    const update = () => setPosture(across.matches ? 'dual-portrait' : stacked.matches ? 'dual-landscape' : undefined);
    update();
    across.addEventListener('change', update);
    stacked.addEventListener('change', update);
    return () => {
      across.removeEventListener('change', update);
      stacked.removeEventListener('change', update);
    };
  }, []);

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
