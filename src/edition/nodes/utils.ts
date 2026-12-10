import { type SubgraphOutputsInputs } from '../../types';

export function formatId(id: string): string {
  if (id.length <= 20) {
    return id;
  }

  return id.split('.').pop() ?? id;
}

export function sortByPosition(
  a: SubgraphOutputsInputs,
  b: SubgraphOutputsInputs,
): number {
  return (a.positionY || 0) - (b.positionY || 0);
}
