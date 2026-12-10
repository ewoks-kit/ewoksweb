import { type EwoksMarkerEnd } from '../../../ewoksTypes';

export type MarkerEndOption = EwoksMarkerEnd;

export interface RFEdgeStyle {
  style: { stroke: string | undefined };
  labelStyle: { fill: string | undefined };
  labelBgStyle: { stroke: string | undefined };
}
