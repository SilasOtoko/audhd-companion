'use client';

import { useEffect, useRef, useState } from 'react';
import { addItem, addTodo, removeItem, removeTodo, finishOnboarding, type ItemListKey } from '@/lib/store';
import type { OnboardingStep } from '@/lib/onboardingSteps';
import type { AppData } from '@/lib/types';
import { ListStep } from './ListStep';
import { QuoteCard } from './QuoteCard';
import { InfoDialog } from './InfoDialog';
import type { Quote } from '@/data/quotes';

interface StepConfig {
  key: ItemListKey | 'todos';
  title: string;
  description: string;
  suggestions: string[];
  inputLabel: string;
  placeholder: string;
  quote?: Quote;
}

const STEPS: StepConfig[] = [
  {
    key: 'lifeTasks',
    title: 'Your bare minimum, aka Minimum Viable Life',
    description: "These are the few things worth doing even on your hardest days. They'll show up on your survival screen.",
    suggestions: ['Drink some water', 'Eat something', 'Take your meds', 'Brush your teeth', 'Feed the pets', 'Change into clean clothes'],
    inputLabel: 'Add your own',
    placeholder: 'e.g. Open the blinds',
    quote: { text: 'Instead of asking, “What should I do every day?”  try asking a different question:  “What is the least I need to do to stay okay?”', author: 'Sage Collins', source: 'The AuDHD Survival System' },
  },
  {
    key: 'todos',
    title: 'Things to get to sometime',
    description: 'Start your to-do list with anything on your mind. No due dates. On functional days, the app will suggest a few.',
    suggestions: [],
    inputLabel: 'Add a to-do',
    placeholder: 'e.g. Call the dentist',
  },
];

const ABOUT = -1;
const WELCOME = 0;
const DONE = STEPS.length + 1;
const INTRO = DONE + 1;

const STEP_INDEX: Record<OnboardingStep, number> = {
  about: ABOUT,
  welcome: WELCOME,
  'life-tasks': 1,
  todos: 2,
  summary: DONE,
  modes: INTRO,
};

interface OnboardingProps {
  data: AppData;
  /** Start on a specific step instead of the usual one. */
  initialStep?: OnboardingStep;
  /** Force first-time (true) or editing (false) behavior. Defaults from saved data. */
  firstTime?: boolean;
  /** Replaces the normal finish, which marks setup complete. */
  onFinish?: () => void;
}

const primaryButton = 'min-h-12 rounded-full bg-accent px-6 font-semibold text-accent-fg outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg';
const secondaryButton = 'min-h-12 rounded-full border-2 border-line px-6 font-semibold outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg';
const textOnly = 'underline hover:text-accent hover:cursor-pointer';

export function Onboarding({ data, initialStep, firstTime, onFinish }: OnboardingProps) {
  const hasSavedLists = data.lifeTasks.length + data.todos.length > 0;
  // First-timers start with the app intro; someone coming back to edit skips ahead.
  const [step, setStep] = useState(() => {
    if (initialStep) return STEP_INDEX[initialStep];
    return hasSavedLists ? 1 : data.introDone ? WELCOME : ABOUT;
  });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);

  // Move focus to the new heading on each step so screen readers follow along.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const finish = () => (onFinish ? onFinish() : finishOnboarding());
  // Editing an existing care kit (not first-time setup): allow leaving at any step.
  const isEditing = firstTime === undefined ? data.introDone : !firstTime;
  const exitButton = isEditing && (
    <button type='button' onClick={finish} className={secondaryButton}>
      Save edits and exit
    </button>
  );

  if (step === ABOUT) {
    return (
      <div className='space-y-10'>
        <QuoteCard
          quote={{
            text: 'Why does everything feel harder than it should?',
          }}
        />
        <header className='space-y-3'>
          <h1 ref={headingRef} tabIndex={-1} className='text-3xl font-semibold outline-none'>
            Welcome to AuDHD Companion
          </h1>
          <p className='text-lg text-muted'>
            A companion for the good days and the hard days, built around ideas from
            <cite>
              <a href='https://www.amazon.com/dp/B0GK6W357B'>The AuDHD Survival System </a>
            </cite>
            by Sage Collins. I highly recommend getting this book and using this app as a companion tool for it.
          </p>
        </header>

        <section className='space-y-2'>
          <p>This app is meant to better match how AuDHD brains function. Instead of task lists with deadlines or schedules, this app is meant to help give structure to your good days and bad. Then, you can get things done at your own speed.</p>
        </section>

        <section className='space-y-2'>
          <h2 className='text-2xl'>How it works</h2>
          <p>The app has two modes, Functional and Survival, that you&apos;ll switch between based on whichever mode you feel you are in. You&apos;ll start by filling out some information to populate these. We&apos;ll call it your Care Kit.</p>

          <InfoDialog triggerLabel="How do I tell which mode I'm in?" title="How do I tell which mode I'm in?">
            <p>You don&apos;t need a complicated assessment. You can usually tell by asking a few simple questions:</p>
            <ul>
              <li>Does starting feel possible or forced?</li>
              <li>How much effort does thinking require right now?</li>
              <li>How much tolerance do I have for noise, people, and friction?</li>
            </ul>
            <p>If everything feels heavy, you&apos;re likely in survival mode. If there&apos;s some flexibility, you&apos;re probably in functioning mode.</p>
            <cite>Collins, Sage. The AuDHD Survival System: Simple Daily Structures for Task Paralysis, Burnout, and Overwhelm (p. 32). (Function). Kindle Edition.</cite>
          </InfoDialog>
        </section>

        <button type='button' onClick={() => setStep(WELCOME)} className={primaryButton}>
          Next
        </button>
      </div>
    );
  }

  if (step === WELCOME) {
    return (
      <div className='space-y-8'>
        <QuoteCard
          quote={{
            text: 'You’re not lazy. You’re not broken. And you don’t need another productivity hack that collapses by Wednesday.',
          }}
        />
        <header className='space-y-3'>
          <h1 ref={headingRef} tabIndex={-1} className='text-3xl font-semibold outline-none'>
            Let&apos;s pack your care kit
          </h1>
          <p className='text-lg text-muted'>On a good day, you can set things up so hard days take less thinking. Otherwise known as &ldquo;Designing for low capacity days&rdquo;. It only takes a few minutes to start. There are two short lists, and you can skip any of them and fill it in later.</p>
        </header>
        <div className='flex flex-wrap gap-3'>
          <button type='button' onClick={() => setStep(1)} className={primaryButton}>
            Let&apos;s start
          </button>
          {!isEditing && (
            <button type='button' onClick={() => setStep(ABOUT)} className={secondaryButton}>
              Back
            </button>
          )}
          {exitButton}
        </div>
      </div>
    );
  }

  if (step === INTRO) {
    return (
      <div className='space-y-10'>
        <header className='space-y-3'>
          <h1 ref={headingRef} tabIndex={-1} className='text-3xl font-semibold outline-none'>
            Two modes, one button
          </h1>
          <p className='text-lg text-muted'>Energy changes from day to day, and even hour to hour. The app changes with it.</p>
        </header>

        <section className='space-y-2'>
          <h2 className='text-xl font-semibold'>Functional mode</h2>
          <p>For when you have some energy. Update your care kit, chip away at your to-do list, and make decisions ahead of time so hard days are easier. You&apos;re here now.</p>
        </section>

        <section className='space-y-2'>
          <h2 className='text-xl font-semibold'>Survival mode</h2>
          <p>For when you&apos;re drained. The app strips down to the bare basics, what helps you recover, and things you already decided. Nothing to plan and nothing to catch up on.</p>
        </section>

        <section className='space-y-4'>
          <h2 className='text-xl font-semibold'>The switch</h2>
          <p>A button at the bottom of every screen switches modes. It&apos;s always in the same spot, takes one tap, and never asks if you&apos;re sure. Switch whenever you notice your energy change, and switch back just as easily.</p>
          <figure className='space-y-2'>
            <div aria-hidden='true' className='mx-auto flex min-h-14 max-w-sm items-center justify-center rounded-full bg-accent px-8 text-lg font-semibold text-accent-fg'>
              Switch to survival mode
            </div>
            <figcaption className='text-center text-sm text-muted'>It looks like this. It appears once you finish here.</figcaption>
          </figure>
        </section>

        <div className='flex flex-wrap gap-3'>
          <button type='button' onClick={finish} className={primaryButton}>
            Got it, take me to the app
          </button>
          <button type='button' onClick={() => setStep(DONE)} className={secondaryButton}>
            Back
          </button>
        </div>
      </div>
    );
  }

  if (step === DONE) {
    const counts = [
      { label: 'bare-minimum tasks', count: data.lifeTasks.length },
      { label: 'to-dos', count: data.todos.length },
    ];
    return (
      <div className='space-y-8'>
        <header className='space-y-3'>
          <h1 ref={headingRef} tabIndex={-1} className='text-3xl font-semibold outline-none'>
            Your care kit is packed
          </h1>
          <p className='text-lg text-muted'>Anything you skipped can be filled in later from &ldquo;Set up your care kit.&rdquo;</p>
        </header>
        <ul className='space-y-1'>
          {counts.map(({ label, count }) => (
            <li key={label}>
              {count} {label}
            </li>
          ))}
        </ul>
        <div className='flex flex-wrap gap-3'>
          <button type='button' onClick={() => (isEditing ? finish() : setStep(INTRO))} className={primaryButton}>
            {isEditing ? 'Done' : 'Next'}
          </button>
          <button type='button' onClick={() => setStep(STEPS.length)} className={secondaryButton}>
            Back
          </button>
        </div>
      </div>
    );
  }

  const config = STEPS[step - 1];
  const items = config.key === 'todos' ? data.todos : data[config.key];
  const onAdd = (label: string) => (config.key === 'todos' ? addTodo(label) : addItem(config.key, label));
  const onRemove = (id: string) => (config.key === 'todos' ? removeTodo(id) : removeItem(config.key, id));

  return (
    <div className='space-y-8'>
      <QuoteCard quote={config.quote} />
      <header className='space-y-3'>
        <p className='text-sm font-medium text-muted'>
          Step {step} of {STEPS.length}
        </p>
        <h1 ref={headingRef} tabIndex={-1} className='text-3xl font-semibold outline-none'>
          {config.title}
        </h1>
        <p className='text-lg text-muted'>{config.description}</p>
      </header>

      <ListStep key={config.key} items={items} suggestions={config.suggestions} inputLabel={config.inputLabel} placeholder={config.placeholder} onAdd={onAdd} onRemove={onRemove} />

      <nav aria-label='Setup steps' className='flex flex-wrap items-center justify-between gap-3'>
        <span className='flex gap-3'>
          <button type='button' onClick={() => setStep(step + 1)} className={primaryButton}>
            Next
          </button>
          {step > 1 && (
            <button type='button' onClick={() => setStep(step - 1)} className={secondaryButton}>
              Back
            </button>
          )}
          {exitButton}
        </span>
        <button type='button' onClick={() => setStep(step + 1)} className={textOnly}>
          Skip for now
        </button>
      </nav>
    </div>
  );
}
