import { type EwoksLink } from '../ewoksTypes';
import { type EdgeWithData } from '../types';
import {
  convertRFMarkerEndToEwoks,
  hasDefinedFields,
  calcDataMapping,
  notUndefinedValue,
} from '../utils/utils';
import { isString } from './typeGuards';

function handleRequired(required: boolean | 'auto' | undefined) {
  if (required === undefined || required === 'auto') {
    return {};
  }
  return { required };
}

// EwoksRFLinks --> EwoksLinks for saving
export function toEwoksLinks(links: EdgeWithData[]): EwoksLink[] {
  const tempLinks: EdgeWithData[] = [...links].filter(
    (link) => !link.data.startEnd,
  );

  return tempLinks.map(
    ({
      label,
      source,
      sourceHandle,
      target,
      targetHandle,
      data: {
        on_error,
        map_all_data,
        required,
        comment,
        sub_source,
        sub_target,
        data_mapping,
        conditions,
        cache_if_optional,
      },
      type,
      markerEnd,
      style,
      animated,
    }) => {
      const datamapping = data_mapping && calcDataMapping(data_mapping);

      const conditionsValue = conditions?.map((con) => {
        return {
          source_output: con.name,
          value: con.value,
        };
      });

      const ewoksMarkerEnd = convertRFMarkerEndToEwoks(markerEnd);

      const linkUiProps = {
        ...(isString(label) && {
          label,
        }),
        ...(comment && { comment }),
        ...(type && { type }),
        ...(ewoksMarkerEnd ? { markerEnd: ewoksMarkerEnd } : {}),
        ...(style?.stroke ? { color: style.stroke } : {}),
        ...notUndefinedValue(animated, 'animated'),
        ...(sourceHandle && sourceHandle !== 'sr' && { sourceHandle }),
        ...(targetHandle && targetHandle !== 'tl' && { targetHandle }),
      };

      return {
        source,
        target,
        ...(sub_source && { sub_source }),
        ...(sub_target && { sub_target }),
        ...(datamapping && {
          data_mapping: datamapping,
        }),
        ...(conditionsValue && {
          conditions: conditionsValue,
        }),
        ...handleRequired(required),
        ...notUndefinedValue(on_error, 'on_error'),
        ...notUndefinedValue(map_all_data, 'map_all_data'),
        ...(hasDefinedFields(linkUiProps) && { uiProps: linkUiProps }),
        ...notUndefinedValue(cache_if_optional, 'cache_if_optional'),
      };
    },
  );
}
