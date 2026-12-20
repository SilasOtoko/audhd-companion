'use client';

import { OptionalListEditor } from './OptionalListEditor';

export function EnergyDrainsEditor() {
  return (
    <OptionalListEditor
      listKey='energyDrains'
      title='What drains your energy'
      description='Noticing your drains makes it easier to plan around them. Add to this whenever something comes to mind.'
      suggestions={['Phone calls', 'Loud or crowded places', 'Unexpected changes', 'Long social time', 'Bright lights', 'Lots of small decisions', 'Masking', 'Errands with many stops']}
      placeholder='e.g. Driving in traffic'
    />
  );
}
