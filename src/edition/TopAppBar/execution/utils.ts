import { executeWorkflow } from '../../../api/workflows';
import { hasDefinedFields } from '../../../utils/utils';
import { type EngineDropdownOption } from '../models';
import {
  DROPDOWN_TO_SERVER_ENGINE,
  type ExecutionInputTableRow,
} from './models';

function hasDefinedProperties(item: ExecutionInputTableRow) {
  return item.name !== '' && item.value !== '';
}

export async function execute(
  workflowId: string,
  inputsRows: ExecutionInputTableRow[],
  engineOption: EngineDropdownOption,
  queue: string,
): Promise<void> {
  const inputs = inputsRows
    .filter(hasDefinedProperties)
    .map(({ name, value, target }) => {
      if (target === 'All nodes') {
        return { name, value, all: true };
      }

      if (target === 'All input nodes') {
        return { name, value };
      }

      return { name, value, id: target.id };
    });

  const engine = DROPDOWN_TO_SERVER_ENGINE[engineOption];

  const execute_arguments = {
    ...(inputs.length > 0 ? { inputs } : {}),
    ...(engine ? { engine } : {}),
  };

  await executeWorkflow(workflowId, {
    ...(hasDefinedFields(execute_arguments) ? { execute_arguments } : {}),
    ...(queue ? { submit_arguments: { queue } } : {}),
  });
}
