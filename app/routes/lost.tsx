import { ArrowUpRight, Code2 } from 'lucide-react';
import Memoji from '../main/Memoji.png';
import type { Route } from './+types/lost';

export function meta(_: Route.MetaArgs) {
  return [
    { title: 'Lost & found | rolan.dev' },
    { name: 'description', content: 'Found something of Tyler’s? Get in touch to return it.' },
  ];
}

export default function Lost() {
  return (
    <main className='flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 px-6 py-12 text-center text-slate-900 dark:from-gray-900 dark:via-gray-950 dark:to-gray-950 dark:text-slate-100'>
      <div className='max-w-xl'>
        <p className='inline-flex items-center gap-2 font-display text-sm font-semibold tracking-widest text-slate-600 dark:text-slate-400'>
          <Code2 size={20} aria-hidden='true' /> ROLAN.DEV / LOST &amp; FOUND
        </p>
        <img src={Memoji} alt='' className='mx-auto mt-6 size-28 object-contain sm:size-36' />
        <h1 className='mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl'>
          Found something <span className='rainbow-text whitespace-nowrap'>of mine?</span>
        </h1>
        <p className='mt-6 text-xl text-slate-600 dark:text-slate-300'>
          Thanks for looking out for me! Use the form to tell me what you found
          and how I can reach you to get it back.
        </p>
        <a
          href='https://docs.google.com/forms/d/e/1FAIpQLSdlfOOCq4JQi4hVbEI0wirvLBb4jhSkCul4RZY7HPSDNpUzQA/viewform?usp=sf_link'
          className='mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white'
        >
          Open the lost &amp; found form <ArrowUpRight size={18} aria-hidden='true' />
        </a>
      </div>
    </main>
  );
}
