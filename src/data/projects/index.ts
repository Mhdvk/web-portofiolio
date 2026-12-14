import { salesflow, salesFlowStages } from './salesflow';
import { kasirTbMakmur } from './kasir-tb-makmur';
import { carbonTracker } from './carbon-tracker';
import { roomBorrowing } from './room-borrowing';
import { tbcheckAi } from './tbcheck-ai';
import type { ProjectItem } from './types';

export type { ProjectCategory, ProjectItem } from './types';
export { salesFlowStages };

export const projects: ProjectItem[] = [
  salesflow,
  kasirTbMakmur,
  carbonTracker,
  roomBorrowing,
  tbcheckAi,
];
