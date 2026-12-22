import { LocalizedString } from './LocalizedString';
import { OrderEventActionType } from '../enum/OrderEventActionType';
/**
 An event action configured for an order or quote trigger in the Event Action Manager, that a send can be targeted at
 */
export interface OrderEventActionOption {
  /** The id of the event action, to pass in `eventActionConfigIds` of the matching trigger mutation */
  id: string;
  /** What the event action does */
  action: OrderEventActionType;
  /** The localized names of the event action */
  names: LocalizedString[];
  /** Whether the event action runs when a send of its trigger is not targeted (no `eventActionConfigIds`). A non-default event action only runs when a send targets it by id */
  isDefault: boolean;
}
