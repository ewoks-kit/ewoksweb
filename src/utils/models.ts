import {
  type EwoksCondition,
  type EwoksDataMapping,
  type EwoksMarkerEnd,
} from '../ewoksTypes';

export interface CommonNodeUiProps {
  borderColor?: string | undefined;
}

export interface LinkUiProps {
  markerEnd?: EwoksMarkerEnd | undefined;
  style?: { stroke: string } | undefined;
  comment?: string | undefined;
  label?: string | undefined;
}

export interface LinkCommonProps {
  data_mapping?: EwoksDataMapping[] | undefined;
  conditions?: EwoksCondition[] | undefined;
}
