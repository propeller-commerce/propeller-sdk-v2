import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for ChannelCreateInput
 Input for creating a new channel within a tenant.
 */
export interface ChannelCreateInput {
  /** Unique name for the channel within the tenant */
  name: string;
  /** Localized descriptions for the channel in different languages */
  descriptions?: LocalizedStringInput[];
  /** Reference to the root catalog item for this channel */
  catalogRootId?: number;
  /** Reference to the anonymous user account for this channel */
  anonymousUserId?: number;
  /** BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Ids of the markets this channel sells in. Without marketIds and defaultMarketId, the channel gets the tenant's default market.
The list can't be empty, and it can't be null.
Without defaultMarketId, a list of one market makes that market the default; a longer list needs defaultMarketId too.

Errors: MARKET_NOT_FOUND_ERROR for an unknown market, CHANNEL_INVALID_MARKETS_ERROR when the default market isn't in the list, or when a longer list comes without defaultMarketId. */
  marketIds?: string[];
  /** BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Id of the channel's default market: the market the front-end shows first.
Must be one of marketIds. Without marketIds, the channel gets just this market. Can't be null.

Errors: MARKET_NOT_FOUND_ERROR for an unknown market, CHANNEL_INVALID_MARKETS_ERROR when it isn't one of marketIds. */
  defaultMarketId?: string;
}
