/**
 * Every service method added in the 0.21.0 schema sync (PWP-1165): the typed call
 * must send the right operation with the right variables and unwrap its result.
 * Runs offline. The arguments are deliberately not cast, so a wrong input type or a
 * variable the interface lacks is a compile error.
 */
import * as fs from 'fs';
import * as path from 'path';
import { GraphQLClient } from '../../src/client/GraphQLClient';
import {
  addressService,
  businessRuleService,
  cartService,
  categoryService,
  companyService,
  eventActionConfigService,
  GuidedSellingService,
  guidedSellingService,
  machineService,
  MarketService,
  marketService,
  orderService,
  priceService,
  productService,
  tenantService,
  userService,
} from '../../src';
import { CashRounding } from '../../src/enum/CashRounding';
import { MachineVisibility } from '../../src/enum/MachineVisibility';

const client = new GraphQLClient({ endpoint: 'https://x.test/gql', securityMode: 'direct', apiKey: 'k', defaultLanguage: 'NL' });

type Case = [operation: string, call: () => Promise<unknown>, variables: Record<string, unknown>];

const market = marketService(client);
const selling = guidedSellingService(client);
const machine = machineService(client);
const user = userService(client);
const tenant = tenantService(client);

const key = { source: 'ERP', sourceId: 'M-1' };
const id = 'id-1';

const cases: Case[] = [
  ['markets', () => market.getMarkets(), {}],
  ['market', () => market.getMarket(id), { id }],
  ['marketUpdate', () => market.updateMarket({ id, input: { cashRounding: CashRounding.STEP_0_05 } }), { id, input: { cashRounding: 'STEP_0_05' } }],
  ['marketDelete', () => market.deleteMarket(id), { id }],
  ['marketAssignCompanies', () => market.assignCompanies({ id, input: { companyIds: [1, 2] } }), { id, input: { companyIds: [1, 2] } }],
  ['marketUnassignCompanies', () => market.unassignCompanies({ id, input: { companyIds: [1] } }), { id, input: { companyIds: [1] } }],
  ['marketAssignCustomers', () => market.assignCustomers({ id, input: { customerIds: [3] } }), { id, input: { customerIds: [3] } }],
  ['marketUnassignCustomers', () => market.unassignCustomers({ id, input: { customerIds: [3] } }), { id, input: { customerIds: [3] } }],

  ['guidedSellingFlow', () => selling.getFlow(id), { id }],
  ['guidedSellingFlows', () => selling.getFlows(), {}],
  ['guidedSellingFlowDelete', () => selling.deleteFlow(id), { id }],
  ['guidedSellingFlowStats', () => selling.getFlowStats({ flowId: id }), { flowId: id }],
  ['guidedSellingFlowVersions', () => selling.getFlowVersions({ flowId: id }), { flowId: id }],
  ['guidedSellingFlowVersionPublish', () => selling.publishFlowVersion({ flowId: id, version: 2 }), { flowId: id, version: 2 }],
  ['guidedSellingConversation', () => selling.getConversation({ id, turnsInput: { page: 2 } }), { id, turnsInput: { page: 2 } }],
  ['guidedSellingConversations', () => selling.getConversations(), {}],
  ['guidedSellingConversationDelete', () => selling.deleteConversation(id), { id }],

  ['machineUpdate', () => machine.patchMachine({ ...key, input: { visibility: MachineVisibility.PUBLIC } }), { ...key, input: { visibility: 'PUBLIC' }, language: 'NL', imageVariantFilters: { transformations: [] } }],
  ['machineDelete', () => machine.deleteMachine(key), key],
  ['machineAddParts', () => machine.addMachineParts({ id, input: { parts: [{ sku: 'A', quantity: 2, name: [] }] } }), { id, input: { parts: [{ sku: 'A', quantity: 2, name: [] }] }, language: 'NL', imageVariantFilters: { transformations: [] } }],
  ['machineRemoveParts', () => machine.removeMachineParts({ id, input: { skus: ['A'] } }), { id, input: { skus: ['A'] }, language: 'NL', imageVariantFilters: { transformations: [] } }],
  ['machineMove', () => machine.moveMachine({ id, parentId: 'p' }), { id, parentId: 'p', language: 'NL', imageVariantFilters: { transformations: [] } }],
  ['machineMoveAbove', () => machine.moveMachineAbove({ id, targetId: 't' }), { id, targetId: 't' }],
  ['machineMoveBelow', () => machine.moveMachineBelow({ id, targetId: 't' }), { id, targetId: 't' }],
  ['machineMoveToTop', () => machine.moveMachineToTop({ id }), { id }],
  ['machineMoveToBottom', () => machine.moveMachineToBottom({ id }), { id }],
  ['sparePartMoveAbove', () => machine.moveSparePartAbove({ id, targetId: 't' }), { id, targetId: 't' }],
  ['sparePartMoveBelow', () => machine.moveSparePartBelow({ id, targetId: 't' }), { id, targetId: 't' }],
  ['sparePartMoveToTop', () => machine.moveSparePartToTop(id), { id }],
  ['sparePartMoveToBottom', () => machine.moveSparePartToBottom(id), { id }],

  ['adminUserPreference', () => user.getAdminUserPreference(id), { id }],
  ['adminUserPreferences', () => user.getAdminUserPreferences(), {}],
  ['adminUserPreferenceDelete', () => user.deleteAdminUserPreference(id), { id }],
  ['adminUserMfaReset', () => user.resetAdminUserMfa('a@example.com'), { email: 'a@example.com' }],
  ['contactDeleteBulk', () => user.deleteContacts([1, 2]), { ids: [1, 2] }],

  ['tenantCreationStatus', () => tenant.getTenantCreationStatus('w'), { workflowId: 'w' }],
  ['tenantTeardownStatus', () => tenant.getTenantTeardownStatus('w'), { workflowId: 'w' }],

  ['orderPdfTemplates', () => orderService(client).getOrderPdfTemplates(), {}],
  ['orderGetPDF', () => orderService(client).getOrderPDF(5, 'tpl'), { orderId: 5, templateId: 'tpl' }],
  ['orderGetPDF', () => orderService(client).getOrderPDF(5), { orderId: 5 }],
  ['quoteGetPDF', () => orderService(client).getQuotePDF(6, 'tpl'), { quoteId: 6, templateId: 'tpl' }],
  ['eventActionConfigOptions', () => eventActionConfigService(client).getEventActionConfigOptions(), {}],
  ['productDeleteBulk', () => productService(client).deleteProducts([1]), { productIds: [1] }],
  ['categoryDeleteBulk', () => categoryService(client).deleteCategories([1]), { categoryIds: [1] }],
  ['companyDeleteBulk', () => companyService(client).deleteCompanies([1]), { ids: [1] }],
];

// Methods whose whole input object is one argument: the input type itself is checked by the
// compiler, so one shared placeholder is enough to check the wiring.
const input = { marker: 1 } as never;
const inputCases: Case[] = [
  ['marketCreate', () => market.createMarket(input), { input }],
  ['guidedSellingStep', () => selling.runStep(input), { input }],
  ['guidedSellingOutcomeReport', () => selling.reportOutcome(input), { input }],
  ['guidedSellingFlowCreate', () => selling.createFlow(input), { input }],
  ['guidedSellingFlowUpdate', () => selling.updateFlow({ id, input }), { id, input }],
  ['guidedSellingFlowVersionCreate', () => selling.createFlowVersion({ flowId: id, input }), { flowId: id, input }],
  ['machineBulkUpsert', () => machine.bulkUpsertMachines(input), { input }],
  ['machineAssignCompanies', () => machine.assignMachineCompanies(input), { input }],
  ['machineUnassignCompanies', () => machine.unassignMachineCompanies(input), { input }],
  ['machineAssignCustomers', () => machine.assignMachineCustomers(input), { input }],
  ['machineUnassignCustomers', () => machine.unassignMachineCustomers(input), { input }],
  ['machineAssignmentsBulkUpdate', () => machine.bulkUpdateMachineAssignments(input), { input }],
  ['adminUserPreferenceCreate', () => user.createAdminUserPreference(input), { input }],
  ['adminUserPreferenceUpdate', () => user.updateAdminUserPreference({ id, input }), { id, input }],
  ['tenantCreationInitiate', () => tenant.initiateTenantCreation(input), { input }],
  ['tenantTeardownInitiate', () => tenant.initiateTenantTeardown(input), { input }],
  ['cartUpsertItemsByProductId', () => cartService(client).upsertCartItemsByProductId({ id, input }), { id, input, language: 'NL', imageVariantFilters: { transformations: [] } }],
  ['cartValidateAndProcess', () => cartService(client).validateAndProcessCart({ id, input }), { id, input, language: 'NL', imageVariantFilters: { transformations: [] } }],
  ['orderEventActions', () => orderService(client).getOrderEventActions(input), { input }],
  ['businessRuleDecisionTableSave', () => businessRuleService(client).saveBusinessRuleDecisionTable(input), { input }],
  ['incentiveRuleSave', () => businessRuleService(client).saveIncentiveRule(input), { input }],
  ['companyAddressDeleteBulk', () => addressService(client).deleteCompanyAddresses(input), { input }],
  ['customerAddressDeleteBulk', () => addressService(client).deleteCustomerAddresses(input), { input }],
  ['priceCalculateBulk', () => priceService(client).calculatePrices(input), { input }],
];

// Attributes on carts, tenders and orders can be internal, and these responses reach shoppers.
it('cart, tender and order fragments do not request attributes', () => {
  const dir = path.join(__dirname, '../../src/graphql/fragment');
  const files = fs.readdirSync(dir).filter((f) => /^(Cart|Tender|Order)/.test(f));
  expect(files.length).toBeGreaterThan(20);
  expect(files.filter((f) => /^\s*attributes\b/m.test(fs.readFileSync(path.join(dir, f), 'utf8')))).toEqual([]);
});

describe('0.21.0 schema sync: service methods', () => {
  let fetchSpy: jest.SpyInstance;

  beforeEach(() => {
    fetchSpy = jest.spyOn(global, 'fetch' as any);
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it.each([...cases, ...inputCases])('%s', async (operation, call, variables) => {
    const payload = { from: operation };
    fetchSpy.mockResolvedValueOnce(new Response(JSON.stringify({ data: { [operation]: payload } }), { status: 200 }));

    await expect(call()).resolves.toEqual(payload);

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body as string);
    expect(body.operationName).toBe(operation);
    expect(body.variables).toEqual(variables);
    // Every variable sent must be declared, or the API ignores or rejects it.
    for (const name of Object.keys(body.variables)) expect(body.query).toMatch(new RegExp(`\\$${name}\\b`));
  });

  it('the class forms of the new services delegate to the factories', async () => {
    fetchSpy.mockImplementation(async (_url, init) => {
      const { operationName } = JSON.parse(init.body);
      return new Response(JSON.stringify({ data: { [operationName]: operationName } }), { status: 200 });
    });
    await expect(new MarketService(client).getMarket(id)).resolves.toBe('market');
    await expect(new GuidedSellingService(client).getFlow(id)).resolves.toBe('guidedSellingFlow');
  });
});
