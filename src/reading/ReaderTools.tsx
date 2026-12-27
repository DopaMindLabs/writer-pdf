import type { Reading } from './reader.types';
import { MARKING_TOOLS } from './markingToolList';
import { SelectionTools } from './SelectionTools';
import { hex } from './colours';
import { MarkingTools } from './MarkingTools';

export const ReaderTools = ({ prefs, tools: t, focus }: Reading) => {
  const shown = MARKING_TOOLS.filter((a) => prefs.buttons.tools.some((b) => b.id === a.id && b.shown))
    .filter((a) => focus.phase !== 'active' || a.id === 'select' || prefs.focus.tools.some((id) => id === a.id))
    .map((a) => a.id);
  return t.selection ? (
    <SelectionTools
      colours={prefs.highlights.colours}
      onHighlight={(c) => {
        t.mark('highlight', hex[c]);
      }}
      onAction={t.perform}
    />
  ) : (
    <MarkingTools
      tool={t.tool}
      size={prefs.appearance.controlSize === 'large' ? 'touch' : 'compact'}
      direction={prefs.buttons.toolsGo === 'bottom' ? 'row' : 'column'}
      shown={shown}
      colour={t.colour}
      onToolChange={t.choose}
      onColour={t.cycle}
      onUndo={t.undo}
      onRedo={t.redo}
    />
  );
};
