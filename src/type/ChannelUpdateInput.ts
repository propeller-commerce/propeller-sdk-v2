import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for ChannelUpdateInput
 Input for updating an existing channel. All fields are optional.
 */
export interface ChannelUpdateInput {
  /** Unique name for the channel within the tenant */
  name?: string;
  /** Localized descriptions for the channel in different languages */
  descriptions?: LocalizedStringInput[];
  /** Reference to the root catalog item for this channel */
  catalogRootId?: number;
  /** Reference to the anonymous user account for this channel */
  anonymousUserId?: number;
  /** BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Ids of the markets this channel sells in. Replaces the full list.
A channel always has at least one market, so the list can't be empty, and it can't be null.
Without defaultMarketId, the channel's default market stays when it is still in the list, and a list of one market makes that market the default; any other list needs defaultMarketId too.

Errors: MARKET_NOT_FOUND_ERROR for an unknown market, CHANNEL_INVALID_MARKETS_ERROR when the default market isn't in the list, or when the list leaves out the current default and has more than one market without defaultMarketId. */
  marketIds?: string[];
  /** BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Id of the channel's default market: the market the front-end shows first.
Must be one of the channel's markets: of marketIds when that is sent too. Can't be null.

Errors: MARKET_NOT_FOUND_ERROR for an unknown market, CHANNEL_INVALID_MARKETS_ERROR when it isn't one of the channel's markets. */
  defaultMarketId?: string;
}
