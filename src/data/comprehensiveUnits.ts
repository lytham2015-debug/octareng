import { alignGS8Unit } from './globalSuccess8Practice';
import { UnitTopicComprehensive } from '../types';
import { UNITS_1_TO_4 } from './units1to4Data';
import { UNITS_5_TO_8 } from './units5to8Data';
import { UNITS_9_TO_12 } from './units9to12Data';

export const COMPREHENSIVE_UNITS: UnitTopicComprehensive[] = [
  ...UNITS_1_TO_4,
  ...UNITS_5_TO_8,
  ...UNITS_9_TO_12
].map(alignGS8Unit);

export function getComprehensiveUnitById(unitId: number): UnitTopicComprehensive | undefined {
  return COMPREHENSIVE_UNITS.find(u => u.id === unitId || u.number === unitId);
}
