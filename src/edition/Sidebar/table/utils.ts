import { type LinkData, type NodeData, type Options } from '../../../types';

export function calcEdgeInputOptions(linkData: LinkData): Options | undefined {
  const { links_input_names } = linkData;
  const values = links_input_names || [];

  return values.length > 0 ? { values, requiredValues: [] } : undefined;
}

export function calcEdgeOutputOptions(linkData: LinkData): Options | undefined {
  const { links_required_output_names, links_optional_output_names } = linkData;
  const requiredValues = links_required_output_names || [];
  const optionalValues = links_optional_output_names || [];

  const values = [...requiredValues, ...optionalValues];

  return values.length > 0 ? { values, requiredValues } : undefined;
}

export function calcNodeInputOptions(
  nodeData: NodeData | undefined,
): Options | undefined {
  const requiredValues = nodeData?.task_props.required_input_names || [];
  const optionalValues = nodeData?.task_props.optional_input_names || [];

  const values = [...requiredValues, ...optionalValues];

  return values.length > 0 ? { values, requiredValues } : undefined;
}

export function transformInObject(
  value: unknown,
  type: string | undefined,
): object {
  if (type === 'list') {
    return Array.isArray(value) ? (value as unknown[]) : [];
  }

  if (type === 'dict') {
    return typeof value === 'object' && !Array.isArray(value) && value
      ? value
      : {};
  }

  return {};
}
