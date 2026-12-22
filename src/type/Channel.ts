import { Market } from './Market';
import { LocalizedString } from './LocalizedString';
import { Tenant } from './Tenant';
/**
 Object class for Channel
 */
export interface Channel {
  /** id field */
  id: number;
  /** name field */
  name: string;
  /** Channel descriptions per language */
  descriptions?: LocalizedString[];
  /** Catalog root id */
  catalogRootId?: number;
  /** Channel anonymous user id */
  anonymousUserId?: number;
  /** Channel creation date */
  createdAt: string;
  /** Channel last modified date */
  lastModifiedAt: string;
  /** Tenant this channel belongs to */
  tenant: Tenant;
  /** BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

The markets this channel sells in, oldest first. A channel always has at least one market; one of them is its default market. */
  markets: Market[];
  /** BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

The channel's default market: the market the front-end shows first. Always one of the channel's markets.

Errors: MARKET_NOT_FOUND_ERROR if the channel has no default market. Every channel gets one when it is created, so this only happens when its data is broken. */
  defaultMarket: Market;
}
