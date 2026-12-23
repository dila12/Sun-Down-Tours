import type { ArticleContent } from '../articles/types';
import { SIGIRIYA_DEST } from './sigiriya';
import { ELLA_DEST } from './ella';
import { YALA_DEST } from './yala';
import { KANDY_DEST } from './kandy';
import { DAMBULLA_DEST } from './dambulla';
import { GALLE_DEST } from './galle';
import { MIRISSA_DEST } from './mirissa';
import { HIRIKETIYA_DEST } from './hiriketiya';
import { COLOMBO_DEST } from './colombo';
import { NEGOMBO_DEST } from './negombo';
import { BENTOTA_DEST } from './bentota';
import { TRINCOMALEE_DEST } from './trincomalee';
import { WELIGAMA_DEST } from './weligama';
import { NUWARA_ELIYA_DEST } from './nuwaraEliya';
import { ANURADHAPURA_DEST } from './anuradhapura';
import { POLONNARUWA_DEST } from './polonnaruwa';
import { ARUGAM_BAY_DEST } from './arugamBay';
import { KALPITIYA_DEST } from './kalpitiya';

export { DEST_PAGE_IDS, DEST_HUB_CARDS, getDestHubCardMeta } from './catalog';
export type { DestHubCardMeta, DestPageId } from './catalog';

/**
 * Registry of full destination detail content (English base + locale overlays).
 * Keyed by page id from site data / catalog.
 */
export const DESTINATION_CONTENT: Record<string, ArticleContent> = {
  destSigiriya: SIGIRIYA_DEST,
  destElla: ELLA_DEST,
  destYala: YALA_DEST,
  destKandy: KANDY_DEST,
  destDambulla: DAMBULLA_DEST,
  destGalle: GALLE_DEST,
  destMirissa: MIRISSA_DEST,
  destHiriketiya: HIRIKETIYA_DEST,
  destColombo: COLOMBO_DEST,
  destNegombo: NEGOMBO_DEST,
  destBentota: BENTOTA_DEST,
  destTrincomalee: TRINCOMALEE_DEST,
  destWeligama: WELIGAMA_DEST,
  destNuwaraEliya: NUWARA_ELIYA_DEST,
  destAnuradhapura: ANURADHAPURA_DEST,
  destPolonnaruwa: POLONNARUWA_DEST,
  destArugamBay: ARUGAM_BAY_DEST,
  destKalpitiya: KALPITIYA_DEST,
};

/** Look up the full localized content registry entry for a destination page id. */
export function getDestination(pageId: string): ArticleContent | undefined {
  return DESTINATION_CONTENT[pageId];
}
