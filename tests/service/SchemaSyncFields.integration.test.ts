/**
 * Live, read-only check of the fields the 0.21.0 schema sync (PWP-1165) added to
 * shared fragments. `throwOnPartialErrors` is on: a field the storefront key may not
 * read comes back as a partial error, which the default client only logs, and a refused
 * non-null field blanks out its whole parent. Skips without `.env.local`.
 */
import {
  cartService,
  channelService,
  companyService,
  machineService,
  marketService,
  orderService,
  priceService,
  productService,
  userService,
} from '../../src';
import type { Contact } from '../../src/type/Contact';
import type { Product } from '../../src/type/Product';
import { ProductStatus } from '../../src/enum/ProductStatus';
import { GraphQLClient } from '../../src/client/GraphQLClient';
import { TestHelpers } from '../helpers/testHelpers';
import { hasLiveAuth, hasLiveCredentials, testConfig } from '../config';

const listing = (offset: number) => ({ language: testConfig.DEFAULT_LANGUAGE, page: 1, offset, statuses: [ProductStatus.A] });
const isProduct = (item: object): item is Product => 'productId' in item;

type MachineNode = { id: string; sparePartProducts?: { itemsFound: number }; machines?: MachineNode[] };
const flatten = (m: MachineNode): MachineNode[] => [m, ...(m.machines ?? []).flatMap(flatten)];

const describeLive = hasLiveCredentials() && hasLiveAuth() ? describe : describe.skip;

describeLive('0.21.0 schema sync: new fields on staging', () => {
  let guest: GraphQLClient;
  let shopper: GraphQLClient;
  let contact: Contact;

  beforeAll(async () => {
    guest = TestHelpers.createTestClient();
    shopper = await TestHelpers.createAuthenticatedClient();
    guest.updateConfig({ throwOnPartialErrors: true });
    shopper.updateConfig({ throwOnPartialErrors: true });
    contact = (await userService(shopper).getViewer({})) as Contact;
  });

  it('viewer: login fields and the markets of the company', () => {
    expect(typeof contact.loginCount).toBe('number');
    expect(contact).toHaveProperty('lastLoginAt');
    expect(contact).not.toHaveProperty('isLoggedIn');
    expect(contact.company).toHaveProperty('markets');
  });

  it.each(['guest', 'shopper'])('products as %s: exclusive, stock quantities, no discount cost price', async (who) => {
    const { items } = await productService(who === 'guest' ? guest : shopper).getProducts({ input: listing(12) });
    const product = items.find(isProduct)!;
    expect(['Y', 'N']).toContain(product.exclusive);
    expect(product.inventory).toHaveProperty('totalFreeQuantity');
    expect(product.inventory).toHaveProperty('nextExpectedDeliveryDate');
    expect(JSON.stringify(product.price ?? {})).not.toContain('costPrice');
  });

  it.each(['guest', 'shopper'])('machine as %s: tree fields, keys and parts', async (who) => {
    const client = who === 'guest' ? guest : shopper;
    // Not getMachines(): that query is deeper than the API allows, see queryDepth.test.ts.
    const { data } = await client.execute<{ machines: { items: MachineNode[] } }>({
      query: '{ machines(input: { offset: 50 }) { items { id sparePartProducts { itemsFound } machines { id sparePartProducts { itemsFound } machines { id sparePartProducts { itemsFound } } } } } }',
    });
    const withParts = (data?.machines.items ?? []).flatMap(flatten).find((m) => m.sparePartProducts?.itemsFound);
    if (!withParts) throw new Error('no machine with parts on staging: this test needs one');
    const machine = await machineService(client).getMachine({ id: withParts.id });
    expect(machine.sparePartProducts?.items?.length).toBeGreaterThan(0);
    expect(machine.rootId).toBeTruthy();
    expect(Array.isArray(machine.sources)).toBe(true);
    expect(Array.isArray(machine.ancestors)).toBe(true);
  });

  it('channel and markets', async () => {
    const channel = await channelService(guest).getChannel({ channelId: testConfig.CHANNEL_ID });
    const markets = await marketService(guest).getMarkets();
    expect(markets.map((m) => m.id)).toContain(channel.defaultMarket.id);
    await expect(marketService(guest).getMarket(markets[0].id)).resolves.toMatchObject({ code: markets[0].code });
  });

  it('company: markets', async () => {
    const company = await companyService(shopper).getCompany({
      id: contact.company!.companyId,
      contactPAConfigInput: { page: 1, offset: 5 },
      companyAttributesInput: {},
      contactSearchArguments: { page: 1, offset: 5 },
    });
    expect(company).toHaveProperty('defaultMarket');
  });

  it('orders: fulfilment state and applied incentives, without attributes', async () => {
    const orders = await orderService(shopper).getOrders({ companyIds: [contact.company!.companyId], page: 1, offset: 1 });
    expect(orders.items[0].fulfillmentState).toBeTruthy();
    const order = await orderService(shopper).getOrder({ orderId: orders.items[0].id });
    expect(Array.isArray(order.appliedIncentives)).toBe(true);
    expect(order).not.toHaveProperty('attributes');
    expect(order.items.length).toBeGreaterThan(0);
  });

  it('cart: sharing and recalculation mode, without attributes', async () => {
    const carts = await cartService(shopper).getCarts({ contactIds: [contact.contactId], offset: 1 });
    if (!carts.items.length) return;
    const cart = await cartService(shopper).getCart({
      cartId: carts.items[0].cartId,
      language: testConfig.DEFAULT_LANGUAGE,
      imageSearchFilters: { page: 1, offset: 1 },
    });
    expect(cart).toHaveProperty('shared');
    expect(cart).toHaveProperty('recalculationMode');
    expect(cart).not.toHaveProperty('attributes');
  });

  // Needs a pricing role: the storefront key is refused, the order-editor key may be allowed.
  it('priceCalculateBulk: one line per product, with a price or an error', async () => {
    const { items } = await productService(guest).getProducts({ input: listing(3) });
    const productIds = items.filter(isProduct).map((p) => p.productId);
    const editor = new GraphQLClient({ endpoint: testConfig.GRAPHQL_ENDPOINT, securityMode: 'direct', apiKey: testConfig.ORDER_EDITOR_API_KEY });
    const lines = await priceService(editor).calculatePrices({ lines: productIds.map((productId) => ({ productId, quantity: 1 })) });
    expect(lines.map((l) => l.productId).sort()).toEqual([...productIds].sort());
    for (const line of lines) expect(Boolean(line.price) !== Boolean(line.error)).toBe(true);
  });
});
