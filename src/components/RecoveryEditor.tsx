'use client';

import { OptionalListEditor } from './OptionalListEditor';

export function RecoveryEditor() {
  return (
    <OptionalListEditor
      listKey='recoveryActivities'
      title='What helps you recover'
      description='Pick what tends to recharge you. Survival mode will show these instead of general ideas.'
      suggestions={['Lie down somewhere quiet', 'Take a nap', 'Warm shower or bath', 'Listen to familiar music', 'Watch a comfort show', 'Weighted blanket', 'Time with a pet', 'Sit outside']}
      placeholder='e.g. Play a cozy game'
    />
  );
}
