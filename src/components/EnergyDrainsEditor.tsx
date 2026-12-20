'use client';

import Link from 'next/link';
import { addItem, removeItem, useAppData } from '@/lib/store';
import { ListStep } from './ListStep';

const SUGGESTIONS = ['Phone calls', 'Loud or crowded places', 'Unexpected changes', 'Long social time', 'Bright lights', 'Lots of small decisions', 'Masking', 'Errands with many stops'];

const linkButton = 'inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-accent-fg outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg';

/** Optional list, filled in whenever someone wants to, outside the main setup. */
export function EnergyDrainsEditor() {
  const data = useAppData();
  if (!data) return <div className='min-h-dvh' aria-busy='true' />;

  return (
    <div data-mode='functional' className='min-h-dvh bg-bg text-fg'>
      <main className='mx-auto max-w-2xl space-y-8 px-5 pt-12 pb-16'>
        <Link href='/' className='text-muted underline outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg'>
          Back to home
        </Link>
        <header className='space-y-3'>
          <h1 className='text-3xl font-semibold'>What drains your energy</h1>
          <p className='text-lg text-muted'>Noticing your drains makes it easier to plan around them. Add to this whenever something comes to mind.</p>
        </header>

        <ListStep
          items={data.energyDrains}
          suggestions={SUGGESTIONS}
          inputLabel='Add your own'
          placeholder='e.g. Driving in traffic'
          onAdd={(label) => addItem('energyDrains', label)}
          onRemove={(id) => removeItem('energyDrains', id)}
        />

        <Link href='/' className={linkButton}>
          Done
        </Link>
      </main>
    </div>
  );
}
