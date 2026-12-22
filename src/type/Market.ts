import { CashRounding } from '../enum/CashRounding';
import { Channel } from './Channel';
import { LocalizedString } from './LocalizedString';
import { MarketCompaniesResponse } from './MarketCompaniesResponse';
import { MarketCustomersResponse } from './MarketCustomersResponse';
/**
 BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A market: a name with one currency. Prices and other fixed amounts belong to a market.
Exactly one market of a tenant is its default market.
 */
export interface Market {
  /** Unique identifier of the market (a UUID). */
  id: string;
  /** Code of the market, unique within the tenant, exactly as it was created, e.g. CH-CHF. Case-sensitive.
Can never change. */
  code: string;
  /** Name of the market per language. */
  names: LocalizedString[];
  /** Description of the market per language. */
  descriptions?: LocalizedString[];
  /** Currency of the market as an ISO 4217 code, e.g. EUR.
Can never change. */
  currency: string;
  /** Whether this is the tenant's default market. Exactly one market of a tenant is the default.
It is used where there is no channel to pick a market from. */
  isDefault: boolean;
  /** Tax zone used for calls in this market that have no tax zone and no delivery country, e.g. US.
Empty means NL. */
  defaultTaxZone?: string;
  /** Cash rounding step for the order total, e.g. STEP_0_05.
Empty means no rounding. */
  cashRounding?: CashRounding;
  /** Timestamp when the market was created. */
  createdAt: string;
  /** Timestamp when the market was last modified. */
  lastModifiedAt: string;
  /** The channels that sell this market, by id. */
  channels: Channel[];
  /** The companies this market is assigned to, a page at a time, by company id.

AUTH: Role=[user.OWNER,user.EDITOR,user.VIEWER] */
  companies?: MarketCompaniesResponse;
  /** The customers this market is assigned to, a page at a time, by customer id.

AUTH: Role=[user.OWNER,user.EDITOR,user.VIEWER] */
  customers?: MarketCustomersResponse;
}
