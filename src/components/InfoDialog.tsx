'use client';

import { useId, useRef, type ReactNode } from 'react';

interface InfoDialogProps {
  /** Text of the link-style button that opens the dialog. */
  triggerLabel: string;
  /** Heading shown at the top of the dialog. */
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Link-style text that opens an info modal. Uses the native <dialog> element,
 * so focus stays inside while it's open, Escape closes it, and focus goes back
 * to the trigger afterward. Clicking the dimmed backdrop also closes it.
 */
export function InfoDialog({ triggerLabel, title, children, className = '' }: InfoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type='button'
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup='dialog'
        className={`text-left underline outline-offset-4 hover:text-accent hover:cursor-pointer focus-visible:outline-3 focus-visible:outline-fg ${className}`}
      >
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          // A click that lands on the <dialog> itself, not its content, is the backdrop.
          if (event.target === dialogRef.current) close();
        }}
        className='m-auto w-[calc(100%-2.5rem)] max-w-lg rounded-2xl bg-card text-fg shadow-xl backdrop:bg-black/50'
      >
        <div className='space-y-4 p-6'>
          <div className='flex items-start justify-between gap-4'>
            <h2 id={titleId} className='text-2xl font-semibold'>
              {title}
            </h2>
            <button
              type='button'
              onClick={close}
              aria-label='Close'
              className='flex size-11 shrink-0 items-center justify-center rounded-full text-2xl text-muted outline-offset-2 hover:text-fg focus-visible:outline-3 focus-visible:outline-fg'
            >
              <span aria-hidden='true'>&times;</span>
            </button>
          </div>
          <div className='space-y-3 leading-relaxed'>{children}</div>
        </div>
      </dialog>
    </>
  );
}
