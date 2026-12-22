import { Market } from '../type/Market';
import { MarketCompanyActionsResponse } from '../type/MarketCompanyActionsResponse';
import { MarketCreateInput } from '../type/MarketCreateInput';
import { MarketCustomerActionsResponse } from '../type/MarketCustomerActionsResponse';
import { GraphQLClient } from '../client/GraphQLClient';
import { runOperation } from './runOperation';
import { document as marketsDoc } from '../generated/operations/markets';
import { document as marketDoc } from '../generated/operations/market';
import { document as marketCreateDoc } from '../generated/operations/marketCreate';
import { document as marketUpdateDoc } from '../generated/operations/marketUpdate';
import { document as marketDeleteDoc } from '../generated/operations/marketDelete';
import { document as marketAssignCompaniesDoc } from '../generated/operations/marketAssignCompanies';
import { document as marketUnassignCompaniesDoc } from '../generated/operations/marketUnassignCompanies';
import { document as marketAssignCustomersDoc } from '../generated/operations/marketAssignCustomers';
import { document as marketUnassignCustomersDoc } from '../generated/operations/marketUnassignCustomers';
import type { MarketAssignCompaniesVariables, MarketAssignCustomersVariables, MarketUnassignCompaniesVariables, MarketUnassignCustomersVariables, MarketUpdateVariables } from '../generated/operationVariables';
/**
 * Service for markets. A market groups a currency, tax zone and price settings for companies and customers.
 * Markets are in beta in the API and can still change.
 */
export function marketService(client: GraphQLClient) {
  return {
    /**
     * Lists the markets of the tenant.
     */
    async getMarkets(): Promise<Market[]> {
      const result = await runOperation<{ markets: Market[] }>(client, marketsDoc, 'markets');
      return result.data.markets;
    },
    /**
     * Fetches one market.
     * @param id Market id
     */
    async getMarket(id: string): Promise<Market> {
      const result = await runOperation<{ market: Market }>(client, marketDoc, 'market', { id });
      return result.data.market;
    },
    /**
     * Creates a market.
     * @param input Market input data
     */
    async createMarket(input: MarketCreateInput): Promise<Market> {
      const result = await runOperation<{ marketCreate: Market }>(client, marketCreateDoc, 'marketCreate', { input });
      return result.data.marketCreate;
    },
    /**
     * Updates a market.
     * @param variables Variables of the `marketUpdate` operation
     */
    async updateMarket(variables: MarketUpdateVariables): Promise<Market> {
      const result = await runOperation<{ marketUpdate: Market }>(client, marketUpdateDoc, 'marketUpdate', variables);
      return result.data.marketUpdate;
    },
    /**
     * Deletes a market.
     * @param id Market id
     */
    async deleteMarket(id: string): Promise<boolean> {
      const result = await runOperation<{ marketDelete: boolean }>(client, marketDeleteDoc, 'marketDelete', { id });
      return result.data.marketDelete;
    },
    /**
     * Assigns a market to companies. Check `actions.data` for the outcome per company.
     * @param variables Variables of the `marketAssignCompanies` operation
     */
    async assignCompanies(variables: MarketAssignCompaniesVariables): Promise<MarketCompanyActionsResponse> {
      const result = await runOperation<{ marketAssignCompanies: MarketCompanyActionsResponse }>(client, marketAssignCompaniesDoc, 'marketAssignCompanies', variables);
      return result.data.marketAssignCompanies;
    },
    /**
     * Removes a market from companies. Check `actions.data` for the outcome per company.
     * @param variables Variables of the `marketUnassignCompanies` operation
     */
    async unassignCompanies(variables: MarketUnassignCompaniesVariables): Promise<MarketCompanyActionsResponse> {
      const result = await runOperation<{ marketUnassignCompanies: MarketCompanyActionsResponse }>(client, marketUnassignCompaniesDoc, 'marketUnassignCompanies', variables);
      return result.data.marketUnassignCompanies;
    },
    /**
     * Assigns a market to customers. Check `actions.data` for the outcome per customer.
     * @param variables Variables of the `marketAssignCustomers` operation
     */
    async assignCustomers(variables: MarketAssignCustomersVariables): Promise<MarketCustomerActionsResponse> {
      const result = await runOperation<{ marketAssignCustomers: MarketCustomerActionsResponse }>(client, marketAssignCustomersDoc, 'marketAssignCustomers', variables);
      return result.data.marketAssignCustomers;
    },
    /**
     * Removes a market from customers. Check `actions.data` for the outcome per customer.
     * @param variables Variables of the `marketUnassignCustomers` operation
     */
    async unassignCustomers(variables: MarketUnassignCustomersVariables): Promise<MarketCustomerActionsResponse> {
      const result = await runOperation<{ marketUnassignCustomers: MarketCustomerActionsResponse }>(client, marketUnassignCustomersDoc, 'marketUnassignCustomers', variables);
      return result.data.marketUnassignCustomers;
    },
  };
}

/**
 * Backwards-compatible class form. New code should call `marketService(client)`.
 */
export class MarketService {
  private readonly _svc: ReturnType<typeof marketService>;
  constructor(client: GraphQLClient) { this._svc = marketService(client); }
  /**
   * Lists the markets of the tenant.
   */
  getMarkets(): Promise<Market[]> { return this._svc.getMarkets(); }
  /**
   * Fetches one market.
   * @param id Market id
   */
  getMarket(id: string): Promise<Market> { return this._svc.getMarket(id); }
  /**
   * Creates a market.
   * @param input Market input data
   */
  createMarket(input: MarketCreateInput): Promise<Market> { return this._svc.createMarket(input); }
  /**
   * Updates a market.
   * @param variables Variables of the `marketUpdate` operation
   */
  updateMarket(variables: MarketUpdateVariables): Promise<Market> { return this._svc.updateMarket(variables); }
  /**
   * Deletes a market.
   * @param id Market id
   */
  deleteMarket(id: string): Promise<boolean> { return this._svc.deleteMarket(id); }
  /**
   * Assigns a market to companies. Check `actions.data` for the outcome per company.
   * @param variables Variables of the `marketAssignCompanies` operation
   */
  assignCompanies(variables: MarketAssignCompaniesVariables): Promise<MarketCompanyActionsResponse> { return this._svc.assignCompanies(variables); }
  /**
   * Removes a market from companies. Check `actions.data` for the outcome per company.
   * @param variables Variables of the `marketUnassignCompanies` operation
   */
  unassignCompanies(variables: MarketUnassignCompaniesVariables): Promise<MarketCompanyActionsResponse> { return this._svc.unassignCompanies(variables); }
  /**
   * Assigns a market to customers. Check `actions.data` for the outcome per customer.
   * @param variables Variables of the `marketAssignCustomers` operation
   */
  assignCustomers(variables: MarketAssignCustomersVariables): Promise<MarketCustomerActionsResponse> { return this._svc.assignCustomers(variables); }
  /**
   * Removes a market from customers. Check `actions.data` for the outcome per customer.
   * @param variables Variables of the `marketUnassignCustomers` operation
   */
  unassignCustomers(variables: MarketUnassignCustomersVariables): Promise<MarketCustomerActionsResponse> { return this._svc.unassignCustomers(variables); }
}
