'use client';

import Link from 'next/link';
import { addItem, removeItem, useAppData, type ItemListKey } from '@/lib/store';
import { ListStep } from './ListStep';

export interface OptionalListEditorProps {
  listKey: ItemListKey;
  title: string;
  description: string;
  suggestions: string[];
  placeholder: string;
}

const linkButton = 'inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-accent-fg outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg';

/** A page for an optional list, filled in whenever someone wants to, outside the main setup. */
export function OptionalListEditor({ listKey, title, description, suggestions, placeholder }: OptionalListEditorProps) {
  const data = useAppData();
  if (!data) return <div className='min-h-dvh' aria-busy='true' />;

  return (
    <div data-mode='functional' className='min-h-dvh bg-bg text-fg'>
      <main className='mx-auto max-w-2xl space-y-8 px-5 pt-12 pb-16'>
        <Link href='/' className='text-muted underline outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg'>
          Back to home
        </Link>
        <header className='space-y-3'>
          <h1 className='text-3xl font-semibold'>{title}</h1>
          <p className='text-lg text-muted'>{description}</p>
        </header>

        <ListStep
          items={data[listKey]}
          suggestions={suggestions}
          inputLabel='Add your own'
          placeholder={placeholder}
          onAdd={(label) => addItem(listKey, label)}
          onRemove={(id) => removeItem(listKey, id)}
        />

        <Link href='/' className={linkButton}>
          Done
        </Link>
      </main>
    </div>
  );
}
