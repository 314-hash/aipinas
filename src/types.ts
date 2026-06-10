/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AdConcept {
  topic: string;
  hook: string;
  visualDirection: string;
  audioVoiceover: string;
  duration: string;
}

export type ThemeMode = 'midnight' | 'light_corporate';

export interface CampaignRegion {
  name: string;
  code: string;
  reach: string;
  conversion: string;
  retention: string;
  growth: number;
}
