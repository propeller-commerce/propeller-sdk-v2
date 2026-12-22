import { OrderEmailTrigger } from '../enum/OrderEmailTrigger';
/**
 Which event actions to list: those of one order or quote trigger, optionally only the ones that run on a channel
 */
export interface OrderEventActionSearchInput {
  /** The order or quote trigger to list the event actions for */
  trigger: OrderEmailTrigger;
  /** Only list the event actions that run on this channel (actions without channels run on every channel). When omitted, the event actions of all channels are listed */
  channelId?: number;
}
