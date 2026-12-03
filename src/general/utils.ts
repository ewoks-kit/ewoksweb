import { type WorkflowDescription } from '../types';
import { type WorkflowOption } from './models';

export function isWorkflowOption(value: unknown): value is WorkflowOption {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'category' in value &&
    typeof value.category === 'string'
  );
}

export function sortByCategory(
  descriptions: WorkflowDescription[],
): WorkflowOption[] {
  return descriptions
    .map((desc) => ({
      ...desc,
      category: desc.category || 'No category',
    }))
    .sort(
      (a, b) =>
        a.category.localeCompare(b.category) || a.id.localeCompare(b.id),
    );
}
