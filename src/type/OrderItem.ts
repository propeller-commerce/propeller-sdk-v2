import { AttributeResultResponse } from './AttributeResultResponse';
import { OrderItemClass } from '../enum/OrderItemClass';
import { TaxCode } from '../enum/TaxCode';
import { YesNo } from '../enum/YesNo';
import { Source } from './Source';
import { Product } from './Product';
/**
 Object class for OrderItem
 */
export interface OrderItem {
  /** The autoincerment ID for the OrderItem */
  id: number;
  /** The ID of the Order the OrderItem belongs to */
  orderId: number;
  /** The UUID for the OrderItem */
  uuid: string;
  /** The class of the orderItem. Either product, incentive, surcharge, postage, payment */
  class: OrderItemClass;
  /** The productId of the OrderItem */
  productId?: number;
  /** The ID of the parent OrderItem */
  parentOrderItemId?: number;
  /** The quantity of the OrderItem */
  quantity: number;
  /** The SKU of the product of the OrderItem */
  sku: string;
  /** Remarks by the customer for the OrderItem */
  notes?: string;
  /** The name of the product of the OrderItem */
  name: string;
  /** The supplier of the product of the OrderItem */
  supplier?: string;
  /** The supplierCode of the product of the OrderItem */
  supplierCode?: string;
  /** The manufacturer of the product of the OrderItem */
  manufacturer?: string;
  /** The manufacturerCode of the product of the OrderItem */
  manufacturerCode?: string;
  /** The eanCode of the product of the OrderItem */
  eanCode?: string;
  /** The original price of the OrderItem, before applying any discounts */
  originalPrice?: number;
  /** The calculated price per unit excluding tax */
  price: number;
  /** The total price of the OrderItem excluding tax */
  priceTotal: number;
  /** The calculated price per unit including tax */
  priceNet?: number;
  /** The total price of the OrderItem including tax */
  priceTotalNet?: number;
  /** The calculated customerPrice of the OrderItem at the time the order was placed */
  customerPrice?: number;
  /** The cost price of the OrderItem at the time the order was placed */
  costPrice?: number;
  /** The discount of the OrderItem */
  discount?: number;
  /** The total tax of the OrderItem */
  tax?: number;
  /**
   * The tax percentage of the OrderItem
   * @deprecated Rounded to a whole number (8.1 becomes 8). Use `taxPercentageDecimal` for the exact rate.
   */
  taxPercentage: number;
  /** The tax percentage of the OrderItem, with decimals (e.g. 8.1) */
  taxPercentageDecimal: number;
  /** The tax code of the OrderItem */
  taxCode: TaxCode;
  /** Is the OrderItem a bonusItem? */
  isBonus: YesNo;
  /** The minimum quantity of the product of the OrderItem */
  minimumQuantity?: number;
  /** The unit of the product of the OrderItem */
  unit?: number;
  /** The package of the product of the OrderItem */
  package?: string;
  /** The package unit of the product of the OrderItem */
  packageUnit?: string;
  /** The package unit quantity of the product of the OrderItem */
  packageUnitQuantity?: string;
  /** The purchase unit of the product of the OrderItem */
  purchaseUnit?: number;
  /** The purchase minimum quantity of the product of the OrderItem */
  purchaseMinimumQuantity?: number;
  /** The requested delivery date for this orderline */
  requestDate?: string;
  /** sources field */
  sources?: Source[];
  /** product field */
  product?: Product;
  /** Lists attributes for this order item based on the search input. Results are paginated with a default of 12 items per page — pass an explicit offset and check itemsFound to retrieve the full set. */
  attributes?: AttributeResultResponse;
}