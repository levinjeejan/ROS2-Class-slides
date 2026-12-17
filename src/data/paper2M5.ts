import { Module } from '../types/course';
import { PAPER2_M5_PART_A_SESSIONS } from './paper2M5PartA';
import { PAPER2_M5_PART_B_SESSIONS } from './paper2M5PartB';

export const PAPER2_MODULE_5: Module = {
  id: 'p2-m5',
  code: 'P2-M5',
  title: 'Manipulators & Motion Planning',
  sessionCountLabel: '12 Sessions · 24 Hours',
  sourceCredit: 'Notes by Levin Jeejan',
  isDraft: false,
  sessions: [...PAPER2_M5_PART_A_SESSIONS, ...PAPER2_M5_PART_B_SESSIONS],
};
