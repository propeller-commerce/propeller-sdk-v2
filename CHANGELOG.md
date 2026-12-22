# Changelog

All notable changes to `@propeller-commerce/propeller-sdk-v2` are documented here.

---
## [0.21.0] - 2026-12-22

Brings the SDK in line with the current GraphQL API: 65 new operations, about 300 new
fields on existing types, and three operations fixed or removed that the API no longer
accepts. (PWP-1165)

### Breaking

- **`TenantService.createTenant` and `deleteTenant` are removed**, with the type
  `TenantCreateInput`. The API dropped both mutations, so every call already failed. Use
  `initiateTenantCreation` and `initiateTenantTeardown`, which start the work and return at
  once; follow them with `getTenantCreationStatus` and `getTenantTeardownStatus`.
- **`AttributeService.deleteAttributeDescriptionBulk` works again and returns
  `AttributeDescriptionBulkDeleteResponse`** instead of `BulkDeleteResponse`, which is
  removed. The new `failures` says why an item was not deleted, and `deletedIds` and
  `failedIds` can be empty.
- **The enum `IncentiveActions` is now `IncentiveAction`**, as in the API, and has its nine
  values. The old one was empty.
- **`category` is optional on `ProductCategoryRelationship` and
  `BaseProductCategoryRelationship`**, because the API can return none.
- Removed without a replacement: the unused type `AttributeBulkResponse`, and `redisKey` and
  `stacktrace` on `BatchMetricsFailedJob`.
- **Many query texts changed**, including `order`, `orders`, `orderGetPDF`, `quoteGetPDF` and
  `contactRegister`. If your server only accepts query texts it knows, for example by hash, let
  it accept the new ones before you upgrade. Otherwise it refuses these requests.
- Some response types gained required members, such as `Product.exclusive` and
  `Order.fulfillmentState`. Code that builds these objects by hand, for example in tests, has
  to add them.

### Added

- **`MarketService`**: list, create, update and delete markets, and assign them to companies
  and customers. Channels, companies, customers and the viewer return their `markets` and
  `defaultMarket`. Markets are in beta in the API and can still change.
- **`GuidedSellingService`**: run a guided selling conversation with `runStep` and
  `reportOutcome`, and manage flows, versions and conversations. Also in beta in the API.
- **`MachineService`**: `patchMachine`, `deleteMachine`, `addMachineParts`,
  `removeMachineParts`, `moveMachine`, `bulkUpsertMachines`, methods to reorder machines and
  parts, and methods to assign machines to companies and customers. `updateMachine` still is
  the create-or-update call. Machines return their place in the tree (`parentId`, `rootId`,
  `ancestors`, `childCount`), `visibility` and `sources`.
- **`CartService.validateAndProcessCart`** places the order only if nothing changed for the
  shopper, and otherwise returns what changed. **`upsertCartItemsByProductId`** sets the
  quantity of several products in one request.
- **`PriceService.calculatePrices`**: prices for many products in one request.
- **Bulk deletes** that report each failure: `deleteProducts`, `deleteCategories`,
  `deleteCompanies`, `deleteContacts`, `deleteCompanyAddresses` and `deleteCustomerAddresses`.
- **Also new**: admin user preferences and `resetAdminUserMfa` on `UserService`,
  `getOrderPdfTemplates` and `getOrderEventActions` on `OrderService`,
  `saveBusinessRuleDecisionTable` and `saveIncentiveRule` on `BusinessRuleService`, and
  `getEventActionConfigOptions` on `EventActionConfigService`. `getOrderPDF` and `getQuotePDF`
  take an optional `templateId`.
- **New fields in the standard responses**:
  - carts: `shared` and `recalculationMode`
  - orders: `fulfillmentState`, `appliedIncentives` and `actionCode`
  - products and clusters: `exclusive`
  - stock: allocated, expected, free and economic quantities, and `nextExpectedDeliveryDate`
  - the logged-in contact or customer (`getViewer`): `lastLoginAt`, `loginCount` and `lastActiveAt`
  - images, videos, documents and attachments: `sources`

### Changed

- **`isLoggedIn` is no longer requested** for contacts and customers. The API always returns
  null for it. Use `lastLoginAt` or `lastActiveAt`.
- `Discount.costPrice` is returned by the discount operations only, not with product prices,
  so a shop does not send a cost price to its visitors.
- `attributes` on carts, tenders, orders and their lines is typed but not requested, because
  it can hold internal attributes that a shopper should not see. Request it in a query of
  your own; on orders, filter on `isPublic` and `isHidden`.
- `SparePart.sortOrder` is typed but not requested: the API can return null for it, and then
  drops the part from the response. Parts still come back in that order.

### Deprecated

- **`Order.items`**, in favour of the paged `itemsPaginated`. It is still requested and
  typed, so existing code keeps working.
- Other members the API has deprecated, such as `taxPercentage` on the order item inputs
  (use `taxPercentageDecimal`) and `externalReference` on machines (use `source` and
  `sourceId`). They still work and are marked `@deprecated` with their replacement.

## [0.20.0] - 2026-12-01

### Added

- **`createContactAccount` and `deleteContactAccount` on `UserService`** (PWP-1106). They
  wrap the `contactCreateAccount` and `contactDeleteAccount` mutations, so an
  authorization manager can give an existing contact a webshop login or take it away.
  `createContactAccount` returns `RegisterContactResponse`, and its `session` belongs to
  the contact: call it server-side only and never return it to a browser. The API allows
  both mutations only under the order-editor key (the storefront key gets FORBIDDEN), and
  neither is in the default `orderEditorMutations`. Both take the generated `ContactCreateAccountVariables` /
  `ContactDeleteAccountVariables`, exported from the package root.
- **`CreateAccountInput.notes`**: the live API accepts it; the type and the schema snapshot now have it.

### Fixed

- **`getOrder` (and the other order operations) return up to 100 attachments, not the first 12** (PWP-1101).
  `OrderMediaFields` selected `media.attachments` without an input, so the API default page of 12 applied
  and the order page listed only those. It now asks for `{ page: 1, offset: 100 }`, the same as the
  storefronts' download routes, in `order`, `orderCreate`, `orderUpdate`, `orderRevision`, `orderRevisions`
  and `orderRevisionRestore`.

## [0.19.2] - 2026-11-19

### Security
- **`passwordResetLink` is no longer routed to `orderEditorApiKey` by default.** The
  mutation returns the reset link in its response, so sending it with the order-editor key
  let any caller take over any account whose email they knew (security review 2026-11,
  finding #1). Nothing in the SDK or the UI packages calls it: the forgot-password flow uses
  `triggerPasswordSendResetEmailEvent`. A project that really needs it elevated can still
  list it in `orderEditorMutations`.

## [0.19.1] - 2026-11-12

### Fixed

- **Category links in a language the category has no slug in.** `CategoryMinimalFields`
  (every `categoryPath`, among others) asked for `slugs(language: $language)`,
  so a category without an English slug came back with none on an English
  page. The apps' URL builders fall back to the first slug, but there was
  nothing to fall back to, so breadcrumbs linked `/en/category/1714` and 404'd.
  The fragment now returns every language's slug; pick the one you need with
  `find(s => s.language === language) ?? slugs[0]`, as the boilerplates do.

## [0.19.0] - 2026-11-12

VAT rates now come with their decimals: Swiss VAT reads 8.1, not 8.

### Added

- **The exact VAT rate on carts, orders and quotes.** The API rounds the old
  tax percentage fields to a whole number, so a shop showed "8% VAT" while it
  charged 8.1%. Each of those fields now has a decimal counterpart, and every
  `cart*`, `order*` and `tender*` operation requests it:

  | Type | Rounded (deprecated) | Exact |
  |---|---|---|
  | `CartTaxLevel`, `CartPostageData`, `CartPaymentData`, `CartItemSurcharge` | `taxPercentage` | `taxPercentageDecimal` |
  | `OrderItem`, `TenderBaseItem`, `TenderMainItem` | `taxPercentage` | `taxPercentageDecimal` |
  | `OrderTotalTaxPercentage` (`order.total.taxPercentages`) | `percentage` | `percentageDecimal` |

  Show the decimal field. A whole-number rate arrives as `21`, so it still
  reads 21%. (PWP-1065)

### Deprecated

- **The rounded `taxPercentage` / `percentage` fields listed above.** They are
  still requested and typed, so existing code keeps working, and they are marked
  `@deprecated` to match the API. They will be removed in a later breaking
  release. `OrderPostageData`, `OrderPaymentData`, `TenderPostage`,
  `TenderPayment`, `TenderItemSurcharge` and `TenderTaxLevel` already return
  the exact rate and are unchanged.

---
## [0.18.1] - 2026-11-03

A host can now hand the client its own `fetch()`, and a query no longer fails
the page when the connection to the API drops once.

### Added

- **`fetch` on `GraphQLClientConfig`.** Supply the `fetch()` the client sends
  requests with; it defaults to the global `fetch`. Pass a request-scoped fetch
  during SSR (Nitro's `event.fetch`, in Nuxt `useRequestEvent()!.fetch`) so a
  relative proxy `endpoint` such as `/api/graphql` is served in-process instead
  of over the network, which fails with `fetch failed` wherever a server can't
  reach its own public hostname. A request-scoped fetch belongs to one request,
  so create the client per request when you pass one. The type is exported as
  `FetchImplementation`. Contributed by Mark Wienk (TRIMM) in
  [#1](https://github.com/propeller-commerce/propeller-sdk-v2/pull/1). (PWP-1091)

### Fixed

- **A query is sent once more when the connection drops.** `GraphQL request
  failed: fetch failed` used to reach the page straight away, so a
  server-rendered page answered 500 where a reload worked. A query now gets one
  more attempt, within the same `timeout`, before the error is thrown.
  Mutations are never resent, since the server may have applied one before the
  connection dropped; timeouts, HTTP error statuses and GraphQL errors are not
  retried. (PWP-1062)

---
## [0.18.0] - 2026-09-24

`product` and `cluster` can now be scoped to a contact and a company, so a
storefront can ask the assortment question the API was always able to answer.

### Added

- **`userId` and `companyId` on the `product` and `cluster` queries.** Both
  arguments have always existed on the schema — the generated operations simply
  did not declare or forward them, so there was no way to reach them through the
  SDK and every call resolved against the bearer token's own identity.

  This is what left a direct link to a product outside the company's POSITIVE
  orderlist opening normally while listings and search correctly hid it: the
  listing queries scope by identity, the single-entity ones could not. With the
  arguments in place, `product(productId:, userId:, companyId:)` answers
  `PRODUCT_NOT_FOUND` for a product outside the contact's assortment, which is
  the correct answer and what a host needs in order to 404 the page. (PWP-1015)

  Both are optional and default to undefined, so every existing call is
  unchanged.

### Notes for consumers

- The API rejects a `companyId` the contact does not belong to ("Unauthorized
  use of companyId"), so a company restored from storage must be validated
  against the contact's companies before it is sent.
- Three adjacent gaps were found while checking this and are deliberately NOT
  in this release, because each is a behaviour change rather than an additive
  argument: `product`/`cluster` also accept `hidden`, `clusterConfig` forwards
  only `clusterId` (so it is not identity-scoped either), and
  `orderGetPDF`/`quoteGetPDF` accept a `revisionNumber`. Say the word and they
  can go in one follow-up rather than three.

---


## [0.17.0] - 2026-09-23

Spare-parts machine fields come back in every language the tenant authored,
instead of only the one the query asked for.

### Changed

- **`SparePartsMachineMinimalFields` no longer passes `(language: $language)`
  to `name`, `description` and `slug`.** The field argument narrowed each of
  them to a single language, which defeated the cross-language fallback every
  consumer implements (`getLocalizedValue` returns the first non-empty entry).
  A machine authored without a slug in the tree language came back with an
  empty `slug`, the UI could not build an href, and the row was dropped from
  the list entirely — a customer saw three of four machines with nothing saying
  so (PWP-993).

  The query-level `machine(… language: $language)` argument is untouched: it
  still selects the tree. Only the per-node localized fields widen.

  Affects `machine`, `machines`, `machineCreate` and `machineUpsert`. All four
  keep `$language` — `MediaImageFields.alt(language: $language)` still
  references it — so no operation is left with an unused variable.

  **Consumers that assumed `name[0]` is the requested language must resolve by
  language instead.** `getLocalizedValue` / `getLanguageString` in core-ui
  already do, so react-ui and vue-ui needed no change.

  Verified against a tenant whose machines are authored EN-only, where both
  forms return one entry; the multilingual path follows the behaviour recorded
  in PWP-1010(b) and still wants confirming on a multilingual tenant.

### Documentation

- **`sum` / `sumNet` on `CartMainItem`, `CartBaseItem` and `TenderMainItem` now
  lead with the warning that they are PER UOM, not line totals**, and point at
  `totalSum` / `totalSumNet`. The description was always accurate but the name
  reads like a line total, so `items.reduce((a, l) => a + l.sum, 0)` looks
  right, compiles green, and returns a number that is wrong by a factor of the
  quantity — a 30-piece line at €15.09 produced €15.09 (PWP-1006).

## [0.16.0] - 2026-08-04

Puts product attributes on the grid. `ProductGridFields` now selects a lean
attribute shape, so listings can render specs without a second round trip to
fetch each product in full.

Additive and backward-compatible: the new operation variable is optional, and
no service method signature changed.

### Added

- **`AttributeResultGridFields`** — a new fragment on `AttributeResult`
  selecting only `attributeDescription { name }` plus the four value branches
  that listings use: `AttributeTextValue.textValues`,
  `AttributeEnumValue.enumValues`, `AttributeIntValue.intValue` and
  `AttributeDecimalValue.decimalValue`. This is deliberately *not*
  `AttributeResultProductFields`, which pulls the full 18-field description,
  the `attribute` union and all six value types — far too much payload when it
  multiplies by every tile in a grid.
- `attributes (input: $attributeResultSearchInput)` on **`ProductGridFields`**.
- `$attributeResultSearchInput: AttributeResultSearchInput` declared on the
  **21 operations** that transitively spread `ProductGridFields` — the
  `category*` queries and mutations, `products`, `crossupsell(s)`,
  `crossupsellCreate` / `Update`, `favoriteList`, `machine(s)`, `machineCreate`
  and `machineUpsert`. The fragment reaches them through `ClusterGridFields`,
  `CrossupsellFields`, `FavoriteListFields`, `ProductsResponseFields` and
  `SparePartFields`, and GraphQL rejects an operation that spreads a fragment
  using a variable it does not declare, so all 21 are required. The `product`
  query already had it.
- `attributeResultSearchInput` on the three **hand-authored** service variables
  interfaces, which codegen does not regenerate:
  `ProductsQueryVariables` (`ProductService.getProducts`),
  `CategoryQueryVariables` (`CategoryService.getCategory`) and
  `CrossupsellsQueryVariables` (`CrossupsellService.getCrossupsells`). The other
  18 operations use generated interfaces and picked the field up automatically.
  Without this the value reached the wire at runtime — the method bodies spread
  `{ ...variables }` — but TypeScript callers could not pass it without a cast.
  `ProductQueryVariables` already exposed it and is unchanged.
- `tests/service/ProductGridAttributes.integration.test.ts` — real-API tests
  covering the shape, the union branches, and that
  `$attributeResultSearchInput` genuinely reaches the server. They run through
  the service layer with the variables annotated as their real interfaces, so a
  regression in any of those hand-authored types is a compile error rather than
  a silent pass.

### Fixed

- Docs build. Docusaurus 3 compiles `.md` as MDX, where a bare `<` starts a JSX
  tag; the 0.15.0 stock-filtering prose wrote the inclusive operators as
  `"<= N"` and broke both `guides/stock-filtering.md` and the generated
  `changelog.md`. The comparisons are now wrapped in inline code.

### Notes

The corresponding `<Op>Variables` interfaces gained an optional
`attributeResultSearchInput`, so existing calls compile unchanged. Pass it to
control how many attributes come back per product:

```typescript
const grid = await products.getProducts({
  input: { page: 1, offset: 24 },
  attributeResultSearchInput: { page: 1, offset: 25 },
});
```

`AttributeColorValue` and `AttributeDateTimeValue` are intentionally not
selected by the grid fragment — an attribute of either type arrives carrying
only `__typename`. Read those through the full `product` query instead.

---

## [0.15.0] - 2026-08-04

Exposes the backend inventory/stock filter so storefronts can filter catalogue
and category listings by stock. Additive and backward-compatible — the filter
is optional everywhere it appears.

Filtering is applied server-side, so the pagination fields on the response
(`itemsFound`, `pages`) describe the filtered set and can be used directly for
paging.

### Added

- **`ProductSearchInventoryFilterInput`** — new exported type with
  `totalQuantity`, `localQuantity` and `supplierQuantity`, each a
  `NumberSearchInput`.
- Optional `inventory` field on all five product-search inputs that accept it
  upstream: `ProductSearchInput`, `CategoryProductSearchInput`,
  `ProductSearchByCategoryInput`, `ProductSearchSearchInput` and
  `SparePartsMachineProductSearchInput`. No service or operation changes were
  needed — these inputs are already passed through as variables, so the filter
  is reachable from `productService.getProducts({ input })`,
  `productSearchByCategory({ input })` and the `categoryProductSearchInput`
  variable on the category queries.
- `docs/content/guides/stock-filtering.md` and a README section covering the
  operator semantics.
- `tests/service/ProductInventoryFilter.integration.test.ts` — guards that the
  filter is applied server-side and that `lessThan` really is inclusive.

### Notes

`NumberSearchInput`'s range operators are **inclusive** despite their names:
`greaterThan: N` is stock `>= N` and `lessThan: N` is stock `<= N`.
Never-stocked products have no inventory record and count as **0**. So:

- in stock — `{ totalQuantity: { greaterThan: 1 } }` (`>= 1`; correctly includes
  products with exactly 1 left)
- out of stock — `{ totalQuantity: { equal: 0 } }`, or
  `{ totalQuantity: { lessThan: 0 } }` (`<= 0`) to also catch negative balances

Do **not** use `lessThan: 1` for out-of-stock — it means `<= 1` and includes
in-stock products with one item remaining.

The committed schema snapshot is refreshed to the production introspection that
carries this filter.

---

## [0.14.0] - 2026-07-28

**Breaking.** Removes the entire deprecated surface — every operation, field
selection, type member and enum value the upstream schema marks `@deprecated`,
plus the service methods that wrapped them. This reverses the v0.12.0 decision
to keep deprecated members annotated for a soft migration; there is no longer a
compatibility shim for any of them.

Consumers must migrate before upgrading. Anything calling the removed service
methods, or reading the removed response fields, will fail to compile.

### Removed

- **23 deprecated root operations**, with their `.graphql` documents and
  generated modules (546 → 523 operations):
  - Queries: `addressesByOrderId`, `companySearch`, `mediaDocument`,
    `mediaDocuments`, `mediaImage`, `mediaImages`, `mediaVideo`, `mediaVideos`,
    `shop`, `shops`
  - Mutations: `bundleAddItems`, `bundleRemoveItem`, `carrierAssignWarehouse`,
    `carrierUnassignWarehouse`, `cartSetUser`,
    `companySearchCleanupOrphanedIndices`, `companySearchFixAliasWriteIndex`,
    `companySearchIndexUpdateMapping`, `companySearchReindex`, `logout`,
    `orderUpdateAddress`, `publishPasswordResetEmailEvent`,
    `shopInvalidateCache`
- **`ShopService` and `LogoutService` deleted** — every method they exposed
  wrapped a removed operation. Also dropped from the `src/service` barrel.
- **10 service methods** across 9 services (removed from both the factory
  object and its backwards-compatible class form):
  `AddressService.getAddressesByOrderId`, `OrderService.getAddressesByOrderId`
  (use `getOrderAddresses`), `BundleService.addItemsToBundle` (use
  `addItemsToBundleAndReturnBundle`), `CartService.setCartUser` (use
  `setCartContact` / `setCartCustomer`),
  `EventActionConfigService.publishPasswordResetEmailEvent` (use
  `UserService.sendPasswordResetEmail`), `UserService.logout`, and the
  `getMediaImage(s)` / `getMediaVideo(s)` / `getMediaDocument(s)` readers on the
  three media services (read via `media.image` / `.images` etc. on the parent
  resource).
- **42 deprecated field selections** from 17 fragments — notably
  `Category.name/description/shortDescription/slug/path`,
  `IBaseProduct.class/language`, `Product.class/language`,
  `OrderStatus.isExportable/isConfirmable/isArchivable`,
  `Channel.channelId/defaultLetterId/shop`, `ClusterConfigSetting.id/name`,
  `Contact.debtorId`, `Inventory.dateModified`, `BusinessRule.shopId`, and
  eight fields on `TenderFields`.
- **62 members** from 32 files in `src/type` and `src/enum`, including the
  enum values `SortOrder.asc`/`.desc` (use `ASC`/`DESC`),
  `PriceSortField.COST_PRICE`, `OrderItemClass.postage`/`.payment`, and
  `CategorySortableFields.dateCreated`/`.dateChanged` (use `createdAt` /
  `lastModifiedAt`).

### Fixed

- `CategoryMinimalFields` and `CategoryRelationshipFields` now pass
  `(language: $language)` to `names`, `descriptions`, `shortDescriptions` and
  `slugs`. The deprecated singular fields they replaced accepted that argument
  and the plural forms accept it identically, so without this the fragments had
  silently lost per-language filtering. `categories` keeps its `$language`
  variable and `CategoriesVariables` is unchanged.
- Tagged five members the schema had newly deprecated and the SDK had not
  caught, then removed them with the rest: `PriceCreateInput.cost`,
  `PriceSearchInput.cost`, `PriceUpdateInput.cost`, `TaxCreateInput.shopId`,
  `TaxSearchInput.shopId`.

### Changed

- `scripts/.schema-drift-exceptions.json` reseeded. The
  `allowedDeprecatedSelections` category is now **empty** (was 737 entries
  across 137 operations) and `exemptFields` drops from 508 to 459 — the 18
  "SDK still declares a member the schema marks `@deprecated`" exemptions are
  gone. Total unfiltered drift 1492 → 513.
- `tests/service/LogoutService.test.ts` replaced by
  `tests/service/TenantService.test.ts`; `tenant` is likewise a zero-variable
  operation, so the zero-variable service contract stays covered.

### Notes

- The three `@deprecated` annotations in `src/client/GraphQLClient.ts` are
  **retained** — they mark SDK-level API choices (`createClient()` over the
  constructor, and the global-singleton pattern), not schema deprecations.
- Schema realigned to the 2026-07-28 production introspection, which also adds
  the `AttributeValueType` object and `CartSearchInput.references`. Neither is
  surfaced yet.

---

## [0.13.0] - 2026-07-17

Makes the machine / spare-parts surface usable by a storefront. Previously
`machine` fetched its `sparePartProducts` with no argument, so a machine page
could not filter, sort, page or search its parts — the schema supported it, the
shipped document didn't.

### Added

- `sparePartsMachineProductSearchInput: SparePartsMachineProductSearchInput`
  variable on the `machine` and `machines` queries and the `machineCreate` /
  `machineUpsert` mutations (every document that spreads `SparePartsMachineFields`
  must declare it), applied as
  `sparePartProducts(input: $sparePartsMachineProductSearchInput)`. Mirrors how
  `CategoryFields` takes `$categoryProductSearchInput`.
  Note the input is all-or-nothing: `language`, `page`, `offset` and `statuses`
  are non-null on the schema, so any caller passing it must pass those four.
- `filterAvailableAttributeInput: FilterAvailableAttributeInput` variable on the
  same four documents, applied as `filters(input: $filterAvailableAttributeInput)`
  in `SparePartsResponseFields` — mirrors `ProductsResponseFields`. Without it a
  machine's parts facets could not be requested, so a filter sidebar over spare
  parts would render empty.
- `fetchOptions?: GraphQLFetchOptions` second parameter on
  `machineService.getMachine` / `.getMachines` and their
  `sparePartsMachineService` twins (plus both class shims), matching
  `categoryService.getCategory`. Without it these methods could not carry a
  cache hint, so machine pages had no way to opt into the data cache.
- `SparePartsMachineMinimalFields` fragment — the machine analogue of
  `CategoryMinimalFields`, used for nested/child machines.

### Changed

- `SparePartsMachineFields` now composes `SparePartsMachineMinimalFields` and
  reuses the existing `SparePartsResponseFields` instead of inlining an
  identical selection twice.
- Localized `name` / `description` / `slug` on machine selections now take
  `(language: $language)`, matching `CategoryMinimalFields`. Selections for an
  untranslated machine come back empty rather than as every language.
- Nested child machines no longer select `sparePartProducts`. Child nodes render
  as cards (`id`/`name`/`slug`/`media`); previously every node dragged its whole
  parts list along on every fetch.

### Removed

- Unused `SearchSparePartsMachineInput` / `CreateSparePartsMachineInput` /
  `UpsertSparePartsMachineInput` imports from both machine services.

---

## [0.12.1] - 2026-07-08

### Added

- `hidden` field to the `CategoryMinimalFields` and `CategoryRelationshipFields`
  fragments, so category selections (including `Product`/`Cluster.categoryRelations`)
  return the visibility flag.

---

## [0.12.0] - 2026-07-08

Large schema-alignment release. Re-syncs the hand-authored types, enums,
fragments and services against the current Propeller v2 GraphQL schema. The
dominant theme is a catalog localization + entity-identity overhaul (plural
localized arrays, `uuid`/`createdAt`/`lastModifiedAt`), but the change spans the
whole schema surface — Order, Shipment, Tenant, Company/Contact/Customer/Valueset
search inputs, and more. **Additive and backward-compatible**: deprecated members
are kept (tagged `@deprecated`), nothing was removed.

### Added

- **87 new operations** (25 queries + 62 mutations) with matching service methods:
  - **3 new services** — `ClusterOptionService`, `AgentService`, `ApiKeyService`
    (available as factory functions and backwards-compat classes).
  - **CategoryService** — `getCategoryBySlug`, `getCategoryBySource`,
    `getCategoryChildren`, `getCategoryHierarchy`, `categoryMoveAbove`/`Below`.
  - **ClusterService** — `getClusters`, cluster↔category assignment / bulk
    add-remove, `clusterAssignProduct`/`clusterUnassignProduct`, `clusterSetDefaultCategory`.
  - **ClusterConfigService** — `getClusterConfigSetting`, `getClusterConfigsPaginated`,
    `clusterConfigSettingCreate`/`Update`/`Delete`, `clusterConfigUpdate`.
  - **ProductService** — `getBaseProducts`, `getProductsRaw`, `getProductSearchByCategory`,
    `getProductSearchSolr`, product↔category/cluster placement + reorder + bulk ops,
    and the product-search reindex / batch-metrics admin operations.
- **New localized + identity fields** across catalog types: plural
  `names`/`descriptions`/`shortDescriptions`/`slugs` (`LocalizedString[]`),
  `uuid`, `type`, `categoryIds`, `createdAt`, `lastModifiedAt`, `sortOrder`,
  Product dimensions (`width`/`height`/`depth`/`weight`/`classId`),
  `categoryRelations`, `crossUpsells`, and the new `BaseProductCategoryRelationship`
  and `BaseProductsResponse` types.
- **New fields on other entities** — `Order.company`, `Shipment.sources`,
  `Tenant.defaultAppLanguage`/`defaultDataLanguage`, `OrderItemUpdateInput.supplier`,
  `term`/`termFields`/`termLanguages` on Company/Contact/Customer/Valueset search
  inputs (with new `CompanyTermField`/`ContactTermField`/`CustomerTermField`/
  `ValuesetTermField`/`ValuesetItemTermField` enums), date-range + `uuids`/`slugs`/
  `categoryIds` filters on category search inputs, `CostPrice*Input.validFrom`/`validTo`,
  and new enum values (`CategoryFieldName.SLUG`, `CostPriceSortField.VALID_FROM`/`VALID_TO`,
  `CustomerSortableField.FIRST_NAME`/`LAST_NAME`, `CategorySortableFields` additions).
- **Real-API integration test suite** — per-service tests that exercise the new
  fields/operations against a live endpoint, gated on `.env.local` credentials
  (skip cleanly in CI). `dotenv` now loads `.env.local` in the test setup.

### Deprecated

- The scalar catalog fields superseded by the plural localized arrays are now
  tagged `@deprecated` but **retained** for backward compatibility: `Category.name`/
  `description`/`shortDescription`/`slug`/`path`, `IBaseProduct`/`Product`/`Cluster`
  `.language`/`.class`, `Cluster.sku`/`defaultLanguage`, `Product.defaultLanguage`/`offers`,
  `ClusterConfigSetting.id`/`name`, `AttributeDescription.defaultValue`. Migrate to
  the plural / new fields (`names`, `slugs`, `type`, `uuid`, …); a future major will remove them.

### Changed

- The upstream schema dropped the `userId` argument from the `category` and
  `categories` queries; the SDK operations no longer send it. The service method
  signatures keep the optional `userId` parameter for source compatibility (it is
  now ignored). No other existing operation arguments changed.
- Regenerated the committed CI schema snapshot (`tests/integration/schema.snapshot.json`)
  and re-baselined the schema-drift ledger against the refreshed schema.

## [0.11.4] - 2026-07-02

### Added

- Expanded the `priceData` selection in the `ProductFields` and `ProductGridFields`
  fragments to include `per`, `list`, `costPrices`, `suggested`, `store`,
  `bulkPriceDiscountType` and `defaultTaxCode` (previously only `display` was fetched).
- Added the now-available `validFrom` and `validTo` fields to the `CostPrice` type,
  matching the schema. Additive and backward-compatible.

## [0.11.1] - 2026-06-04

### Changed

- **Package renamed to `@propeller-commerce/propeller-sdk-v2`** and published to the public
  npm registry for the first time. Install with
  `npm install @propeller-commerce/propeller-sdk-v2`. The GitHub repository URL is unchanged.
  Consumers previously installing via the `github:` URL should switch to
  `"@propeller-commerce/propeller-sdk-v2": "^0.11"`. No API or runtime behaviour changes.

## [0.11.0] - 2026-05-23

Adds a per-operation transport hint slot so host frameworks (Next.js, the
Vue projects' Express SSR proxy, Cloudflare Workers, Nitro) can attach
data-cache options to the underlying `fetch()` call. Additive, fully
backward-compatible — existing callers see no behaviour or type changes.

Note on the `next` field name: it looks Next.js-coupled but is in fact the
de-facto extension slot used by every runtime that extends
`RequestInit` — Next, Cloudflare Workers, Nitro (via `undici`). The SDK
forwards it unmodified and has no Next.js dependency. Hosts that use a
*different* mechanism (e.g. an application-level proxy keyed by request
headers, like propeller-vue's `/api/graphql` LRU) set `headers` on the
client config instead — `fetchOptions` is purely for the runtimes that
consume hints directly on `fetch()`.

### Added

- **`GraphQLFetchOptions` type** (`client/GraphQLClient.ts`). A deliberately
  narrow shape — `{ cache?: RequestCache; next?: { revalidate?, tags? } }` —
  that callers can attach to a single operation to control transport behaviour.
  Exposed via the main entry: `import type { GraphQLFetchOptions } from 'propeller-sdk-v2'`.
- **`fetchOptions` field on `GraphQLOperation`**. Optional. When set, the SDK
  extracts `cache` and `next` from it and forwards them to `fetch()`. The
  shape happens to match the Next.js `fetch` extension, so a Next-aware host
  can attach `{ next: { revalidate: 300, tags: ['product:42'] } }` without
  the SDK taking a Next.js dependency.
- **Optional fifth parameter `fetchOptions` on `runOperation()`** (the helper
  every service method routes through). Service factories that want to expose
  cache hints can pass them through with no per-service type change.

### Why the shape is narrow

We deliberately did NOT type `fetchOptions` as `RequestInit` — callers could
have reached `method` / `body` / `headers` / `signal` and broken SDK
invariants (the HTTP method, the JSON payload, the auth headers, and the
30 s timeout signal are all SDK-owned). `Pick<RequestInit, 'next' | 'cache'>`
was rejected because `next` is not a standard `lib.dom` field — the Pick
would degenerate. The bespoke `GraphQLFetchOptions` keeps the surface tiny
and Next-agnostic.

### Cache-key safety

`fetchOptions` is NEVER serialised into the GraphQL request body. The wire
payload remains `{ query, variables, operationName }`. Two callers passing
the same operation with different `tags` hit the same cache entry — no
cache-key pollution.

### Migration

See [`MIGRATION-0.11.0.md`](./MIGRATION-0.11.0.md) for the Next.js wiring
example and a note on `exactOptionalPropertyTypes`.

---

## [0.10.2] - 2026-05-18

Documentation-quality release. **No runtime behaviour, types, or method
signatures changed** — only JSDoc `@param` names. Safe to upgrade with no
migration.

### Fixed

- Corrected JSDoc `@param` names on service methods so they match the actual
  parameter. Methods aligned to take a single `variables: <Op>Variables`
  object still documented the old conceptual names (`@param input`,
  `@param id`, `@param categoryId`, …); these now read `@param variables`.
  This removes ~350 TypeDoc "@param … which was not used" warnings and makes
  the generated API reference and IDE parameter hints accurate. Correctly
  documented multi-argument methods (e.g. `updateAttribute(id, input)`) are
  unchanged.

---

## [0.10.1] - 2026-05-18

Documentation-only release. **No SDK code, types, or runtime behaviour changed**
— the published package is byte-identical to `0.10.0` apart from the version
number. Safe to upgrade with no migration.

### Changed

- Rebuilt the documentation site from scratch as a Docusaurus 3 app (replacing
  the previous TypeDoc default-theme output) so it matches
  `docs.propeller-commerce.com`: branded navbar/footer, dark mode, local
  search, hand-authored guides plus the full generated API reference. Published
  to the same URL (`https://propeller-commerce.github.io/propeller-sdk-v2/`).
- Dropped the generated docs from the npm tarball (`documentation/**/*` removed
  from `package.json` `files`) — the package is now leaner; the docs live only
  on GitHub Pages.

---

## [0.10.0] - 2026-05-18

> **Breaking release.** Because the changes below are breaking, pin an exact
> version (see Reverting in the migration guide).

Architectural overhaul. Single coordinated breaking release addressing the
class-wrapper, tree-shaking, and deprecated-symbol debt accumulated through
0.x. See [MIGRATION-0.10.0.md](./MIGRATION-0.10.0.md) for the consumer playbook.

### Breaking

- **Wrapper classes → interfaces.** Every type in `src/type/*.ts` (721 files
  — ~400 `*Input` types and ~321 entity/response types) is now
  `export interface X` instead of `export class X` with `Object.assign`
  constructors. Removed ~2,291 auto-generated getter methods. `new Product(…)`,
  `product instanceof Product`, `product.getName('NL')` etc. no longer compile.
  Use direct field access (`product.names`) and the new `getLocalized()` helper
  for localized fields. Audited consumers (`propeller-next`, `propeller-vue`)
  already used direct field access throughout — call-site change is zero.
- **`client` Proxy export removed** from `src/client/GraphQLClient.ts`. Use
  `createClient(config)` and pass the client explicitly to service factories.
- **Service helpers no longer discard partial responses.** `runOperation` (and
  `client.query` / `client.mutate`) now throw `GraphQLOperationError` **only
  when the response has errors AND no `data`**. If the server returns partial
  data alongside errors (the normal GraphQL contract), the data is returned and
  the errors are logged via the client debug channel instead of thrown. Use
  `client.execute()` for the raw `{ data, errors }`. Previously *any* non-empty
  `errors` array threw, discarding partial data.
- **Deprecated `GraphQLClientConfig` keys removed:** `customFragmentsPath`,
  `customQueriesPath`, `customMutationsPath`, `allowCustomOverride`,
  `skipFragmentResolution`. These were no-ops since v0.4.0 (fragment inlining
  moved to build time) and have been emitting warnings.
- **`BaseService` class removed.** Services no longer inherit from a base
  class; each imports its own GraphQL documents and uses the internal
  `runOperation(client, doc, opName, vars)` helper.
- **Service methods aligned to their GraphQL operation's variables.** Every
  service method whose parameters could not express its operation's full set
  of declared variables now takes a single `variables: <Op>Variables` object
  whose fields mirror the operation's declared variables and their
  nullability exactly (`$x: T!` → `x: T`, `$x: T` → `x?: T`). The canonical
  example: `productService.updateProduct(input)` →
  `updateProduct({ productId, input })` — the `productUpdate` mutation
  declares `$productId: Int!` and `$input: UpdateProductInput!`, but the old
  signature could only send `input`, so `productId` was undeliverable. 117
  methods across 41 services were converted; both class form and factory form
  change in lockstep. Scalar-convenience methods that already map 1:1 onto
  their operation's single variable (e.g. `getProductSurcharges(productId)`,
  `loginService.login(input)`) and methods that already took a correct
  `*Variables` object are unchanged. `logoutService.logout()` no longer takes
  a `userId` argument — the `logout` mutation declares no variables. The
  schema-faithful `<Op>Variables` interfaces are exported from the package
  root; a handful of hand-authored interfaces that only existed to model a
  too-narrow argument set were retired in favour of the generated ones.
- **Bundled-map preload removed.** `new GraphQLClient(...)` no longer eats the
  full ~46k-line `queries.ts` + `mutations.ts` bundle on construction. With
  `sideEffects: false` (already set) + per-op imports, a consumer that imports
  only `productService` ships only its query strings.
- **`generated/queries.ts`, `generated/mutations.ts`, `generated/fragments.ts`
  removed.** Replaced by per-op modules under `generated/operations/<op>.ts`,
  each exporting a single `document` string.

### Added

- `createClient(config)` — preferred client factory, mirrors `new GraphQLClient(config)`.
- `GraphQLClientConfig.defaultLanguage` — ISO 639-1 default locale. Service
  factory methods that accept an optional top-level `language` variable and
  aren't given one now fall back to this value (`variables.language ??
  client.getDefaultLanguage()`) before the request is sent. An explicit
  `language` on the call always wins. (In the initial v0.10.0 draft this config
  field was stored but never read by any call site — now wired through.)
- `GraphQLOperationError.document` — the exact GraphQL query/mutation string
  that produced the error, for verbatim logging of failing operations.
- `getLocalized(values, lang, fallback?)` — single helper that replaces ~100
  per-class `getNameLocalized('NL')`-style methods.
- `AnyAddress` — discriminated union of `Address | CartAddress | OrderAddress
  | TenderAddress | WarehouseAddress` for UIs that render any address shape.
- Service factory functions — every `XxxService` class now also has a
  lower-case factory export (`xxxService(client) → { method1, method2, … }`).
  The class form is preserved as a thin BC wrapper.
- `runOperation(client, doc, opName, vars)` exported from `src/service/` —
  internal helper used by every service factory.
- `scripts/fetch-schema.js` — POST-based introspection helper that writes
  `schema.json` as plain UTF-8 (fixes the legacy UTF-16 LE pitfall). Reads
  `PROPELLER_ENDPOINT` + `PROPELLER_API_KEY` from `.env`.
- `tests/integration/schemaAlignment.test.ts` — validates every one of the 459
  generated GraphQL operations against the upstream schema. **The allowlist is
  empty (`{}`)** — every operation matches the live schema with zero drift. The
  test is now a strict regression guard: any new drift fails the build.
- `tests/integration/treeShakeBudget.test.ts` — rewritten to bundle a
  `{ createClient, productService }` fixture with **esbuild** (bundle + minify +
  tree-shaking) and assert real output size. Measured at v0.10.0: ~73 KB
  minified, ~11 KB minified+gzipped (budgets 150 / 30 KB). Replaces the prior
  naive transitive-import file-size sum, which over-counted ~13×.
- `scripts/build-schema-allowlist.js` — one-shot to rebuild the allowlist.

### Deprecated

- `createGraphQLClient(config)` — use `createClient(config)`.
- `initializeClient(config)` + `getClient()` (the global-singleton pattern) —
  create a client with `createClient()` and pass it explicitly to service
  factories. All three now carry `@deprecated` JSDoc and emit a one-time
  `console.warn` (per process, per function) on first use. They remain exported
  from the package root for backward compatibility and will be removed in a
  future release.

### Removed (dead scripts / files)

- `scripts/fix-all-jsdoc.js` and `scripts/fix-jsdoc.ps1` — not wired into build.
- `src/service/BaseService.ts` — replaced by `runOperation`.
- `MIGRATION-0.9.0.md` from repo root — archived to `docs/archive/`.

### Internal

- Build pipeline (`scripts/build-graphql-bundle.js`) now emits per-op modules
  instead of one giant map. Fragment inlining logic is unchanged.
- Source maps and declaration maps are no longer emitted to `dist/cjs`
  (consumers don't need them; saves ~600 KB).
- `tsconfig.cjs.json` sets `declarationMap: false`, `sourceMap: false`.
- **Schema drift fully resolved.** The 177-op allowlist (latent v0.9.x drift
  exposed by the new alignment test) was burned down to zero: authored 46
  missing GraphQL fragments (schema-driven, cycle-broken, required-arg-aware),
  added missing variable declarations to 71 operations (resolved from the
  schema via `graphql` `TypeInfo`), and fixed ~10 individual source bugs
  (wrong fragment-on-type spreads, a missing `...` spread operator, removed
  fields, `Order!` selection-set, `Taxcode` schema-casing).
- **BC class-shim methods are now fully typed.** Every `XxxService` class
  wrapper method mirrors its factory counterpart's parameter and return types
  instead of `(arg: any)` — consumers on the class form regain full
  type-checking.
- Stale `@extends BaseService` JSDoc lines stripped from 22 service files; the
  no-op `{ ...variables }` defensive spread dropped from factory call sites.
- **Variables alignment tooling.** `scripts/build-graphql-bundle.js` now emits
  `src/generated/operationVariables.ts` (one schema-faithful `<Op>Variables`
  per operation) plus an explicit `operationVariablesPublic.ts` re-export
  barrel listing only names the generator declared — so a generated name can
  never ambiguously re-export against a hand-authored service interface.
  `scripts/lib/align-classify.js` is the shared classifier (single source of
  truth) used by the generator and, originally, the one-shot AST-surgical
  alignment codemod (now spent — its output is committed and the driver lives
  in `docs/history/` for provenance, not in the build). `npm run validate` now
  runs `check:drift` (regenerate + byte-compare) so a stale generated surface
  fails the build. `ClusterService.getClusterConfig` is hard-exempt and
  byte-identical to its prior form.

### Migration

See [MIGRATION-0.10.0.md](./MIGRATION-0.10.0.md). Most consumers change ~10
lines of `lib/api.ts` and nothing else.

---

## [0.9.0] - 2026-05-15

Full schema-sync release. Re-introspected from the upstream API and removed every point of drift between the SDK and the live schema. Service method names are preserved across the board — only the GraphQL operation strings inside `executeQuery`/`executeMutation` and the matching `.graphql` files were renamed.

### Breaking

- **42 `@deprecated` fields removed** from `src/type/*.ts` (Product.mediaImages/Videos/Documents, Cart.shopId/userId/user, Order.shopId/externalId/date, Channel.channelId/shop/defaultLetterId, Company.path/slug/inheritProductList, Cluster.drillDowns, OrderStatus.isExportable/Confirmable/Archivable, Pricesheet.contacts/customers/companies, Orderlist.users/companies, Inventory.dateModified, InventoryResponse.dateModified/messages/total, AdminUserTenant.name, Carrier.shippingCost, Contact.debtorId, CompanyContactSearch.debtorId, OrderTotals.orderId, Price.cost, Surcharge.shopId, Tax.shopId, Tender.siteId/shopId, TenderCarrier.amount, Warehouse.shopId, InventoryDeleteResponse.messages, Product.shortName). Their generated getters and fragment-field references are stripped in the same pass.
- **~12 service methods removed** for operations no longer in the schema:
  - Entire services deleted: `ExternalAddressService`, `SparePartService`, `SiteService`, `SparePartsMachineMediaService`, `MediaService`.
  - Methods removed from kept services: `AddressService.getAddressesByUserId`, `ClusterService.getClusters`, `UserService.updateUser`/`createUserAddress`/`updateUserAddress`/`deleteUserAddress`, `MediaAttachmentService.getMediaAttachment(s)`, `WarehouseAddressService.getWarehouseAddress(es)`.
- **Return-shape fixes for ~30 services** where the TS return type didn't match the schema. Notable cases:
  - `CategoryService.getCategories(): Promise<Category[]>` → `Promise<CategoryResponse>`
  - `CategoryService.addProductsClustersToCategory(): Promise<Category>` → `Promise<CategoryAddProductsClustersResponse>`
  - `CategoryService.removeProductsClustersFromCategory(): Promise<Category>` → `Promise<CategoryRemoveProductsClustersResponse>`
  - `AttributeService.getAttributeResultByX(): Promise<AttributeResult>` → `Promise<AttributeResultResponse>` (6 methods)
  - `InventoryService.getInventory(): Promise<Inventory[]>` → `Promise<InventoryResponse>`
  - `CompanyService.importCompaniesCsv(): Promise<Company[]>` → `Promise<CsvImportResponse>`
  - `DiscountService.importDiscountsCsv(): Promise<any>` → `Promise<CsvImportResponse>`
  - `BundleService.addItemsToBundle(): Promise<Bundle>` → `Promise<BundleItem[]>`
  - `BusinessRuleService.getBusinessRuleFieldDefinitions(): Promise<any>` → `Promise<BusinessRuleFieldDefinitionGroup>`
  - `CartService.bulkUpdateCartItems(): Promise<Cart>` → `Promise<BulkResponseData>`
  - `ClusterConfigService.getClusterConfig(): Promise<ClusterConfig>` → `Promise<ClusterConfigResponse>` (also: arg renamed from `id` to `clusterConfigId`)
  - `ClusterConfigService.createClusterConfig(): Promise<ClusterConfig>` → `Promise<ClusterConfigResponse>`
  - `ClusterConfigService.updateClusterConfigSetting()` — signature now `(clusterConfigId, settingId, input)`; returns `Promise<UpdateClusterConfigSettingResponse>`.
  - `ClusterService.getClusterConfig(): Promise<Cluster>` → `Promise<ClusterConfigResponse>` (also: arg renamed `clusterId` → `clusterConfigId`)
  - `EventActionConfigService.getEventActionConfig(): Promise<EventActionConfigResponse>` → `Promise<IEventActionConfig>`
  - `EventActionConfigService.getEventActionConfigs(): Promise<EventActionConfigResponse[]>` → `Promise<EventActionConfigResponse>`
  - `EventActionConfigService.createEventToEmailConfig()/updateEventToEmailConfig(): Promise<EventActionConfigResponse>` → `Promise<EventToEmailConfig>`
  - `EventActionConfigService.createEventToWebHookConfig()/updateEventToWebHookConfig(): Promise<EventActionConfigResponse>` → `Promise<EventToWebHookConfig>`
  - `GCIPUserService.getGCIPUser(): Promise<any>` → `Promise<IBaseUser>`
  - `Media{Image,Video,Document,Attachment}Service.deleteMediaX(): Promise<boolean>` → `Promise<DeleteMediaXResponse>`
  - `OrderService.sendOrderConfirmationEmail(): Promise<boolean>` → `Promise<SendOrderConfirmResponseType>`
  - `OrderService.getOrderPDF()/getQuotePDF(): Promise<any>` → `Promise<Base64File>`
  - `OrderService.getOrderAddress(): Promise<Address>` → `Promise<OrderAddress>`
  - `OrderService.getOrderAddresses(): Promise<Address[]>` → `Promise<OrderAddress[]>`
  - `PaymentService.deletePayment(): Promise<boolean>` → `Promise<Payment>`
  - `PriceService.getDefaultPrice()/explainPrice(): Promise<ProductPrice>` → `Promise<ProductPrice[]>`
  - `ProductService.addSurchargesToProduct(): Promise<boolean>` → `Promise<ConfirmationResponse>`
  - `ProductService.getProductSurcharges(): Promise<SurchargesResponse>` → `Promise<SurchargeProductResponse>`
  - `PurchaseAuthorizationConfigService.getPurchaseAuthorizationConfigs(): Promise<...Response[]>` → `Promise<...Response>` (single paginated response)
  - `SurchargeService.deleteSurcharge(): Promise<boolean>` → `Promise<Surcharge>`
  - `TemplateService.renderDocumentTemplateToPDF(): Promise<any>` → `Promise<Base64File>`
  - `TenderService.addItemToTender()/addItemsToTender(): Promise<Tender>` → `Promise<TenderResponse>` (signatures now take `id: string` first)
  - `UserService.triggerContactSendWelcomeEmailEvent()/triggerCustomerSendWelcomeEmailEvent(): Promise<any>` → `Promise<boolean>`
  - `VerifyTokenService.verifyToken(): Promise<any>` → `Promise<VerifyToken>`
  - `TemplateService.getDocumentTemplate()/getEmailTemplate()` — id arg type changed from `number` to `string` to match `template(id: String!)`.
- **Type-shape fixes**:
  - `BusinessRuleDateExpression.type: string` → `BusinessRuleExpressionTypes`
  - `BusinessRuleDateExpression.operator: string` → `BusinessRuleDateExpressionOperators`
  - `OrderRevision.snapshot: any` → `Order`
  - `Tender.revisions: any[]` → `OrderRevisionResponse`
- **Input-shape fixes**:
  - `OrderRevisionSearchInput.sortInputs: any[]` → `OrderRevisionSortInput[]`
  - `TemplateErrorLogSearchInput.sortInputs: any[]` → `TemplateErrorLogSortInput[]`
  - `UpdateMediaDocumentInput.uploadDocument: UploadFileInput` → `UploadFileInput[]`
  - `UpdateMediaImageInput.uploadImage: UploadFileInput` → `UploadFileInput[]`
  - `UpdateMediaVideoInput.video: UploadVideoInput` → `UploadVideoInput[]`
  - `SurchargeSearchInput.taxCode: Taxcode` → `TaxCode`
  - `UpdateSurchargeInput.taxCode: Taxcode` → `TaxCode`
- **`Taxcode` enum renamed to `TaxCode`** (matches schema casing). 27 type files updated to import the new name. The compat alias `export { Taxcode as TaxCode }` is removed — consumers must use `TaxCode`.
- **2 interfaces converted to classes** for 0.7.0/0.8.0 consistency (gain generated getter methods): `OrderRevisionResponse`, `TemplateErrorLogResponse`.

### Internal (no consumer-visible change to method names)

- 10 GraphQL operations renamed at the wire level to match upstream — service method names are unchanged. Mapping:
  - `clusterGetConfig` → `clusterConfig`
  - `documentTemplate` → `template`, `emailTemplate` → `template` (both methods now hit the unified `template` query)
  - `machineUpdate` → `machineUpsert`
  - `registerContact` → `contactRegister`
  - `registerCustomer` → `customerRegister`
  - `sparePartsMachine` → `machine`, `sparePartsMachines` → `machines`, `sparePartsMachineCreate` → `machineCreate`, `sparePartsMachineUpdate` → `machineUpsert`
  - `tenderAddItem` → `tenderAddItems` (input type now `TenderAddItemsInput` — `addItemToTender(id, input)` adapts the singular input internally; `addItemsToTender(id, input)` takes the new shape directly)
  - `clusterConfigSettingUpdate` → `clusterConfigUpdateSetting`
- Deprecated `.graphql` files removed (alongside their service methods or after rename).
- Fragments updated to drop fields the schema marks deprecated.

### Deprecated (still callable, schema-marked upstream-deprecated)

Service methods now carry `@deprecated` JSDoc tags so TS consumers see the warning in their IDE:

- `CartService.setCartUser` — use `setCartContact`/`setCartCustomer`.
- `LogoutService.logout`, `UserService.logout` — `signOut` mutation coming upstream.
- `AddressService.getAddressesByOrderId`, `OrderService.getAddressesByOrderId` — use `OrderService.getOrderAddresses`.
- `MediaImageService.getMediaImage(s)`, `MediaVideoService.getMediaVideo(s)`, `MediaDocumentService.getMediaDocument(s)` — read via `media.image/images/video/videos/document/documents` on parent resource.
- `ShopService.getShop`, `ShopService.getShops` — shop queries will be removed in a future version.
- `BundleService.addItemsToBundle` — prefer `bundleAddItemsAndReturnBundle`.
- `EventActionConfigService.publishPasswordResetEmailEvent` — use `UserService.sendPasswordResetEmail` (routes through the event-action-manager and template engine).

### Migration

- Run `tsc --noEmit` against your consumer. Every breakage is a removed-field or shape-change that maps to a documented replacement above.
- For paginated return-shape fixes (e.g. CategoryResponse), unwrap with `.items` to get the old array shape: `(await svc.getCategories()).items`.
- For `TaxCode` enum: search/replace `Taxcode` → `TaxCode` in your code.
- For `getOrderAddress(es)`: replace `Address`/`Address[]` consumer types with `OrderAddress`/`OrderAddress[]`.
- For Template methods: id arg is now `string` (was `number`).
- For Tender add-item methods: pass the tender id as the first arg.

---

## [0.8.0] - 2026-05-15

Generates getter methods on every response class in `src/type/`. Each property gets one matching getter; behavior depends on the property's type. The 0.7.0 release restored the classes; this one fills them in.

### Added

- **Localized-array getters**: properties typed as `LocalizedString[]`, `LocalizedStringArray[]`, `LocalizedImage[]`, `LocalizedDocument[]`, `LocalizedAttachment[]`, `LocalizedVideo[]`, or `LocalizedTemplateContent[]` get a `getX(language: string = 'NL')` method. The method matches the requested language, falls back to `'NL'`, and returns the inner value (`.value` / `.values` / `.originalUrl` / `.uri` / `.content` depending on the container). Plural field names are singularized (`product.names` → `product.getName('NL')`). 87 getters of this form.
- **Class-typed getters**: properties whose type is another `src/type/` class (`Foo` or `Foo[]`) get a coercing+memoizing getter. First call wraps a plain object via `new Foo(...)` and writes it back to the field; subsequent calls return the same instance. 173 scalar + 153 array getters of this form (326 total).
- **Pass-through getters**: every other property (scalars, enums, interface refs, primitive arrays) gets a one-line `getX(): T { return this.x; }` for a uniform method-based API. 1,878 getters.
- **Test coverage**: 5 new tests in `tests/types/Getters.test.ts` covering language matching, NL fallback, undefined behavior, class coercion + memoization, and scalar pass-through.

Total: **2,291 getters** across **269 classes**.

### Unchanged

- The 6 `Attribute*Value` classes keep their existing `get value() / set value()` accessors. The new generated getters for their data fields (`id`, `type`, `textValues`, etc.) sit alongside.
- `JSON.stringify` output is unchanged — methods live on the prototype, not as own enumerable properties.
- Service return shape is unchanged. Methods come along for free now that the classes have them.
- The base `AttributeValue` is still an interface (074d6fd shim — no methods).

### Migration

- Consumers can continue using property access (`product.name`, `cart.items[0].price`) without change.
- New surface area: `product.getName('NL')` for localized resolution, `cart.items[0].getPrice()` for class-instance coercion (so calling further methods on the result works without manual wrapping).
- Re-hydrating from JSON still requires `new Product(serialized)` to get the methods back — `JSON.parse` alone yields plain objects.

---

## [0.7.0] - 2026-05-15

Restores the wrapper-class pattern that 0.5.0 removed. The reason: classes are the natural home for instance methods, and we plan to add per-property getters (e.g. `Product.getName(language = 'NL')` for `LocalizedString[]` fields, `Product.getPrice()` returning a typed `ProductPrice`) in follow-up work. Interfaces have no runtime presence, so those methods had nowhere to live.

### BREAKING

- **`src/type/*.ts` types are classes again** (~270 files). Each declares `export class X { ... constructor(data: Partial<X> = {}) { Object.assign(this, data); } }` with the same property set as 0.6.0 (no fields re-added, no fields removed). Definite-assignment markers (`!:`) are back on required properties.
- **Services return class instances**: every `return data as X` from 0.5.0 reverts to `return new X(data)`. Array returns use `data.map(x => new X(x))`. Consumers that called `Object.getPrototypeOf` on responses or relied on identity-with-plain-objects are affected; literal-construction (`const x: Product = { id: 1 } as any`) still works because `Partial<X>` accepts that shape.
- The 6 concrete `Attribute{Text,Color,DateTime,Decimal,Enum,Int}Value` types are classes again with their pre-0.5.0 `get value()` / `set value()` accessor shape delegating to the typed backing field.

### Unchanged (kept from 0.5.0 / 0.6.0)

- The base `AttributeValue` is still an interface — upstream only exposes `id`, and our `type` / `value` discriminator fields are a TypeScript-only structural shim (introduced in 074d6fd). Concrete `Attribute*Value` classes `implements AttributeValue`.
- Enum top-level exports remain — there is no `Enums.*` namespace. The qualified call-site form is preserved by `import * as Enums from 'propeller-sdk-v2'`.
- `initializeService()` stubs remain deleted from every service.
- Every 0.6.0 schema-alignment edit stays (removed fields, `@deprecated` markers, `user`/`tax`/`startSession` operation shapes, `Tax.id: string`).

### Migration

- Consumers consuming SDK responses: no source change required. Class instances satisfy any `Product` / `Cart` / `Order` type position they already use.
- Consumers constructing response types in tests or mocks: use `new Cart({ ... })` (matches the ≤0.4.0 pattern; was `{ ... } as Cart` in 0.5.0–0.6.0).
- Runtime check: `(await cartService.getCart(...)).constructor.name === 'Cart'` now returns `true`. Methods added in follow-up releases will be reachable on every returned instance.

### Tests

- `tests/service/ProductService.test.ts` and `LogoutService.test.ts` reinstate `toBeInstanceOf` assertions removed in 0.5.0. All 36 tests pass.

---

## [0.6.0] - 2026-05-14

Schema alignment pass against the live Propeller v2 GraphQL endpoint (`https://api.helice.cloud/v2/graphql`). The fetched schema had drifted from the SDK's snapshot since v0.2.0 (Feb 19, 2026). This release applies the deletions, surfaces newly-deprecated fields, and updates `schema.json`.

### BREAKING

- **63 type fields removed** across `src/type/*.ts` interfaces. These fields no longer exist upstream; any consumer reading them was already getting `undefined` at runtime. TypeScript will now flag the reads at compile time.
- **150 enum values removed** across `src/enum/*.ts`. Most are concentrated in `BusinessRule*`, `Template*`, `Inventory*`, and other admin/configuration enums.
- **`UserSearchInput` removed** from `src/service/UserService.ts`. The upstream `user` query no longer accepts a `UserSearchInput`; it now takes direct `id: Int` and `login: String` arguments. The `UserService.getUser` signature changes from `getUser(input: UserSearchInput)` to `getUser({ id?: number; login?: string })`. The previously-exported `UserSearchInput` interface is also removed.
- **`UserService.getUsers` removed.** The upstream `users` query no longer exists. The local `getUsers` method was not wired to a real `.graphql` file and not called by either active consumer.
- **`TaxService.getTax(id)` signature changed** from `id: number` to `id: string`. Upstream `Tax.id` is `String!`.
- **`query tax($shopId: Int)` argument removed**: upstream no longer accepts `shopId`.
- **`mutation startSession($siteId: Int)` argument removed**: upstream `startSession` takes zero arguments now.

### Deprecated

- 26 type fields gained `@deprecated` JSDoc tags carrying the upstream `deprecationReason` text. These fields are still served by the API but flagged for removal; consumer code should plan to migrate off them.
- 4 enum values gained `@deprecated` JSDoc tags for the same reason.

### Updated

- `schema.json` refreshed from upstream. Stored UTF-16 LE with BOM per existing convention. Size grew from 8.5 MB to a tighter representation (UTF-8 source converted on write).
- Build pipeline (`scripts/build-graphql-bundle.js`) re-ran fragment inlining; `src/generated/queries.ts` and `mutations.ts` regenerated.

### Not added

- 6 new queries, 11 new mutations, 27 new types, and 6 new enums exist upstream (mostly `agent*` and `gqlApiKey*` / `restApiKey*` surface for AI-agent and API-key admin). These are inventoried but not added in this release. File issues for any that consumer apps need.

### Migration

For each `type_field_removed_from_ts` entry: if your code reads the field, the cleanest migration is to delete the read (the field has been `undefined` at runtime ever since the upstream removed it). If you genuinely need the data, check the upstream schema for the replacement field name — most removals correlate with a renamed/restructured equivalent.

For `getUser`: replace `getUser({ userId: 123 } as UserSearchInput)` with `getUser({ id: 123 })`. For email-based lookup, use `getUser({ login: 'user@example.com' })`.

For `getTax`: change the type of the `id` parameter from `number` to `string`.

---

## [0.5.0] - 2026-05-14

Coordinated breaking-change release. The SDK is now smaller, honest about its types, and uses idiomatic TypeScript shapes. Two consumer apps (`propeller-next`, `propeller-vue`) ship matching migration PRs alongside this tag.

### BREAKING

- **Response types are now `interface`s, not classes.** All 270 wrapper classes in `src/type/*.ts` (e.g. `Product`, `Cart`, `Order`, `Address`, `ProductsResponse`, etc.) are now TypeScript interfaces. The `Object.assign`-style constructor and the `!:` definite-assignment markers are gone.
  - **Migration:** anywhere you wrote `new Cart(data)` or `new Product(data)`, replace with `data as Cart` / `data as Product`. Property access (`product.id`, `cart.items`, etc.) keeps working identically.
  - **`instanceof Cart` checks no longer work** because the class is gone. Audit-verified: no consumer in either `propeller-next` or `propeller-vue` used `instanceof` against an SDK type. If you have such code outside those repos, you'll need to switch to a structural check (e.g. `__typename` discriminator on the response).
- **Enums are now top-level exports.** The `export * as Enums from './enum'` namespace is removed; `export * from './enum'` takes its place. Existing consumer code using the `Enums.X.Y` qualified form keeps working *iff* the import is switched from `import { Enums } from 'propeller-sdk-v2'` to `import * as Enums from 'propeller-sdk-v2'`. No call-site edits are required — only the import line. Both consumer repos ship this change in their 0.5.0 migration PRs.
- **`initializeService()` no-op method removed** from all 54 concrete services. The method has always been an empty stub; calling it was a no-op. Consumers calling `someService.initializeService()` must delete the call. Audit-verified: one such call in `propeller-next/app/checkout/page.tsx:101` is removed in the consumer migration PR.

### Changed

- Service methods that previously wrapped their responses with `new X(data)` now return `data as X`. Functionally identical (the 0.3.0 wrapper class only ran `Object.assign(this, data)` and added a prototype). Net effect: zero per-response allocations and slightly smaller `dist/`.
- The six `Attribute*Value` types (`AttributeColorValue`, `AttributeDateTimeValue`, `AttributeDecimalValue`, `AttributeEnumValue`, `AttributeIntValue`, `AttributeTextValue`) had `get value()` / `set value()` getters that aliased their concrete value field. As interfaces these are flat fields now — `value: any` is declared on each. Reading `.value` continues to work; the runtime aliasing to the concrete field (`colorValue`, `dateTimeValue`, etc.) is no longer automatic — read the concrete field directly.

### Migration recipe

Per consumer file:

```diff
-import { Enums } from 'propeller-sdk-v2';
+import * as Enums from 'propeller-sdk-v2';
```

```diff
-return new Cart(cartData);
+return cartData as Cart;
```

```diff
-await cartService.initializeService();
```

Bump the SDK install ref to `#v0.5.0` (or pin to the commit SHA during testing).

---

## [0.4.0] - 2026-05-14

Internal cleanup pass that is intentionally **non-breaking** for existing consumers. The public surface (wrapper-class shape, service method signatures, `Enums.*` namespace, `client` singleton) is preserved. Highlights below.

### Added

- **Dual ESM + CJS build.** Bundlers (Next.js, Vite, etc.) now resolve real `import` syntax via `dist/esm/`; Node `require()` continues to work via `dist/cjs/`. Driven by a new `exports` field in `package.json` with `import`/`require`/`types` conditions.
- **`orderEditorMutations` config option.** Override the built-in list of mutations routed to `orderEditorApiKey` in direct mode without an SDK upgrade. The built-in list (`orderSetStatus`, `passwordResetLink`, `triggerQuoteSendRequest`, `triggerOrderSendConfirm`) remains the default.
- **Config-validation warnings at construction.** `console.warn` (always-on, not gated by `debug`) when `securityMode: 'proxy'` is combined with `apiKey`/`orderEditorApiKey`, when `securityMode: 'direct'` is set without `apiKey`, and when deprecated config fields are supplied.
- **CI workflow** (`.github/workflows/ci.yml`) running typecheck, build, and tests on Node 18 / 20 / 22.

### Changed

- **Build-time fragment inlining.** `scripts/build-graphql-bundle.js` now parses each operation, transitively inlines all referenced fragments at build time, and writes pre-resolved strings to `src/generated/queries.ts` and `mutations.ts`. The runtime fragment resolver (`src/client/fragmentResolver.ts`) and the runtime `graphql` parse/print step are gone. **`graphql` is now a devDependency**, not a runtime dependency — consumer bundles shed roughly the `graphql` package's footprint.
- **HTTP error messages now include the response body** (truncated to 500 chars). Previously the SDK threw `HTTP error! status: 400` and discarded the body, hiding the GraphQL parse error or upstream error text.
- **`extractOperationName` strips leading `#` comments** before matching the `query NAME`/`mutation NAME` pattern. Anonymous operations now cleanly return `undefined` instead of misidentifying themselves.
- **Deprecated `client` Proxy export now binds `this` correctly.** Methods accessed through the singleton (`client.query(...)`) used to lose their `this` context; they now route through a bound function. `getClient()` remains the preferred path.

### Deprecated

- **`customFragmentsPath`, `customQueriesPath`, `customMutationsPath`, `allowCustomOverride`.** Build-time inlining replaces the runtime override path. These config fields are now silently ignored at runtime and emit a deprecation warning at construction.
- **`GraphQLOperation.skipFragmentResolution`.** No-op since 0.4.0 — there is no runtime fragment resolution to skip. Kept on the interface for source-compatibility.

### Removed

- **`src/client/fragmentResolver.ts`** — runtime fragment AST registry and inlining. Functionality moved to build script.
- **`loadGraphQLDirectory` / `loadFragments` / `loadQueries` / `loadMutations` private methods** on `GraphQLClient` and the runtime `require('fs')` / `require('path')` calls they made. Bundlers no longer flag the SDK for accessing the Node filesystem.

### Fixed

- README examples now match the actual API: `client.execute({ query, variables })` (object form, not positional args), `error.errors` on `GraphQLOperationError` (not `error.response.errors`), accurate service count.
- `SECURITY_SOLUTION.md` removed. Replaced with a "Proxy contract" section in the README that documents the request/response shape consumers need their proxy to support, without referencing a serverless-proxy directory that never shipped.

### Migration notes

- **No code changes required** for typical consumers. Imports, service instantiation (`new ProductService(client)`), method calls, and response object shapes (`product.id`, `product.names`, etc.) are unchanged.
- **Bundler users** will see a smaller bundle (`graphql` no longer ends up in your dependency graph through this SDK).
- **If you used `customFragmentsPath` or related runtime overrides**, see the new build-time approach: edit `src/graphql/fragment/*.graphql` and rerun `npm run build:graphql`. The runtime config fields remain typed for source-compat but are ignored.
- **If you relied on `console.log` from `GraphQLClient`**, pass `debug: true` in config. All internal logs are gated; the new config-validation warnings always fire because they indicate configuration mistakes.

---

## [0.3.0] - 2026-05-14

Architectural hygiene pass. Two behavior changes worth flagging in **BREAKING** below; the rest is internal cleanup that consumers should not notice except as better behavior.

### BREAKING

- **GraphQL errors now throw** (`C1`). When the server returns a non-empty `errors` array, services now throw `GraphQLOperationError` (new export from `propeller-sdk-v2`) instead of returning a response whose `data` is `undefined` and crashing the wrapper-class constructor with a confusing `TypeError`. Callers wrapping service calls in `try/catch` will now receive a typed error with `errors`, `operationName`, and `variables`. Same applies to `GraphQLClient.query()` / `mutate()` / `queryByName()` / `mutateByName()`. `GraphQLClient.execute()` itself still returns the raw response so low-level callers can inspect partial results.
- **Wrapper-type classes are now public-field classes** (`S1`). The ~270 response wrapper classes (e.g. `Product`, `Cart`, `Order`, `ProductsResponse`) were previously implemented with `private _field` + getter/setter pairs. The private fields broke `JSON.stringify`, Redux DevTools serialization, IndexedDB persistence, SSR rehydration, and postMessage transfer. They now use public fields with `!:` definite-assignment for required properties. **Property names are unchanged** — consumer code reading `product.id`, `product.names`, etc. continues to work identically. The `Partial<T>` constructor argument is unchanged. The only observable changes are: (1) `JSON.stringify(product)` now produces a useful object instead of `{}`, (2) `instanceof` still works, (3) `data.field!` is no longer silently coerced inside the constructor — a missing required field stays `undefined` instead of being typed as if present.

### Changed

- `GraphQLClient.getAccessToken()` is now async (`Promise<string | undefined>`) and `isAuthenticated()` is now async. The previous sync return path only worked because the implementation hardcoded `localStorage`; with the new `getAccessToken` config callback (see Added) the resolver may be async.
- `BaseService` constructor no longer parses ~200 fragment ASTs per instance (`C3`). The parsed fragment registry is now module-scoped and shared across every service and every client in the process.
- `BaseService.executeQuery` / `executeMutation` no longer log to the consumer's console on every call (`C4`).
- `GraphQLClient` internal logging is now uniformly gated behind `config.debug`. The previously un-gated `★ →` debug logs in `loadQueries` are now off by default.
- `GraphQLClient.execute` no longer `console.warn`s GraphQL errors. Callers either throw via the higher-level helpers or inspect `result.errors` directly.

### Added

- `GraphQLOperationError` — exported error class with typed `errors: GraphQLErrorEntry[]`, `operationName`, and `variables` fields.
- `GraphQLClientConfig.getAccessToken?: AccessTokenProvider` (`S2`). Supply a custom resolver (sync or async) to integrate the SDK with SSR (Next.js cookies / `getServerSession`), in-memory token stores, refresh flows, or `httpOnly` cookie patterns. Defaults to reading `localStorage['access_token']` in the browser.
- `AccessTokenProvider` type export.

### Removed

- The duplicate regex-based fragment resolver inside `GraphQLClient` (`C2`). Fragment inlining now goes through a single AST-based path shared by all callers (`BaseService`, `client.execute`, `client.query`, `client.mutate`). The previous regex resolver was reachable from public `client.execute`/`query`/`mutate` calls and gave different results than the AST resolver `BaseService` used.
- Per-instance fragment AST parsing in `BaseService` (`C3`).
- Misleading `module` and `browser` fields in `package.json` (`P3`). Both pointed at the CommonJS bundle and could mislead bundlers that honor `module` into treating CJS as ESM. The package is now plain CJS with `main` + `types`; ESM support will land as a separate change with proper conditional exports.

### Fixed

- README claimed "52 service classes"; corrected to 56 (`P6`).

---

## [0.2.0] - 2026-02-20

Major schema synchronization pass. The SDK is now aligned with the current Propeller v2 GraphQL API.

### Added

#### Enums (`src/enum/`)
- `ALLOW_QUOTE_INVALIDATION` — `YES | NO`
- `AttributeAttributeDescriptionTermField` — `NAME | DESCRIPTION`
- `ClusterBulkMoveErrorCode` — `VALIDATION | DB_INSERT | UNKNOWN`
- `CompanySearchIndexTemplate` — `COMPANY_SEARCH | CONTACT_SEARCH | TEMP_ADDRESS | TEMP_CONTACT_COMPANY | TEMP_ATTRIBUTE`
- `OrderRevisionSortField` — `REVISION_NUMBER | CREATED_AT`
- `ProductBulkMoveErrorCode` — `VALIDATION | DB_INSERT | UNKNOWN`
- `RESTRICT_SALES_PRICING_VISIBILITY` — `YES | NO`
- `TaxCode` — `H | L | N | M | CUST`
- `TemplateErrorLogSortField` — `CREATED_AT | ERROR_TYPE | TEMPLATE_ID`
- `TicketSortField` — full set of sort fields for tickets
- `TicketStatus` — `OPEN | IN_PROGRESS | COMPLETED | ARCHIVED`
- `WarehouseSortField` — `LAST_MODIFIED_AT | CREATED_AT`

#### Types (`src/type/`)
- `BulkDeleteResponse` — `deletedIds`, `failedIds`
- `ClaimsResetAllResponse` — `successCount`, `errorCount`, `totalProcessed`, `completed`
- `ClusterBulkMoveError`, `ClusterBulkMoveResponse`
- `ComputedOrderlistsResponse`
- `ProductBulkMoveError`, `ProductBulkMoveResponse`
- `Tenant`, `TenantCreateInput`, `TenantUpdateInput`
- `Ticket`, `TicketCreateInput`, `TicketUpdateInput`, `TicketSearchInput`, `TicketSortInput`, `TicketResponse`
- 25+ new input types: `AddressBulkItemInput`, `AttributeBulkCreateInput`, `CartChildItemBulkInput`, `ChannelCreateInput`, `ChannelUpdateInput`, `ClusterBulkMoveInput`, `ClusterMoveItem`, `ComputedOrderlistsInput`, `OrderAddressBulkInput`, `OrderItemDeleteInput`, `OrderRevisionByOrderSearchInput`, `OrderRevisionsInvalidateInput`, `OrderRevisionSortInput`, `PricesheetsEffectiveInput`, `ProductBulkMoveInput`, `ProductMoveItem`, `SourceSearchInput`, `SourceUpsertInput`, `TemplateErrorLogSortInput`, `ValuesetCreateItemInput`, `WarehouseSortInput`, and others

#### GraphQL fragments (`src/graphql/fragment/`)
- `AttributeDescriptionFields` (critical — was missing, fixing all attributeDescription queries)
- `TicketFields`, `TicketResponseFields`
- `TenantFields`
- `ComputedOrderlistsResponseFields`
- `ClusterBulkMoveErrorFields`, `ClusterBulkMoveResponseFields`
- `ProductBulkMoveErrorFields`, `ProductBulkMoveResponseFields`
- `BulkDeleteResponseFields`
- `OrderRevisionFields`

#### GraphQL queries (`src/graphql/query/`)
- `ticket.graphql`, `tickets.graphql`
- `tenant.graphql`
- `eventActionConfig.graphql`
- `computedOrderlists.graphql`
- `pricesheetsEffective.graphql`

#### GraphQL mutations (`src/graphql/mutation/`)
- 99 missing mutations generated from schema (tickets, tenants, channels, bulk-move, admin users, order revisions, etc.)

#### Services (`src/service/`)
- `AttributeService` — merged `AttributeDescriptionService` + `AttributeResultService` into one; added `getAttribute`, `getAttributes`, `createAttribute`, `updateAttribute`, `deleteAttribute`
- `TicketService` — full CRUD for tickets
- `TenantService` — full CRUD for tenants

### Changed

#### Types
- `Channel` — added `descriptions`, `createdAt`, `lastModifiedAt`, `tenant` fields
- `Cluster` — added `shortNames: LocalizedString[]`
- `Product` — added `shortNames: LocalizedString[]`
- `TenderCarrier` — `id` corrected to `number`; `amount` is now required
- `Company`, `Customer`, `User` — removed deprecated `parentUsergroupId`, `usergroup`, `usergroupPath` fields (Usergroup removed from schema)

#### Services
- `CartService` — replaced deleted `Cart*Variables` external types with locally-defined interfaces
- `CategoryService` — replaced deleted `CategoryInput` with `any`
- `ClusterService` — replaced deleted `Cluster*Variables` with local interfaces using `ClusterCreateInput`/`ClusterUpdateInput`
- `ExternalAddressService` — replaced deleted `ExternalAddress*` types with `any` (type removed from schema)
- `OrderService` — replaced deleted `OrderInput` with `any`
- `PaymentService` — replaced deleted `PaymentInput` with `any`
- `SiteService` — replaced deleted `Site` type with `any` (type removed from schema)
- `SurchargeService` — removed unused `SurchargeInput` import

### Removed

#### Enums
- `AttributeGroupType`, `DocumentType`, `InvoiceStatus`, `LogLevel`, `NotificationType`, `PaymentStatus`, `QuoteStatus`, `UsergroupSortableField`

#### Types (~70 files removed — all absent from current schema)
- All `AttributeGroup*`, `AttributeSet*` types
- All `Cart*Variables`, `CartPurchaseAuthorizationRequestInput`
- All `Category*Input` (CategoryInput, CategoryAttributeInput, CategoryAttributeValueInput)
- All `Cluster*Input`/`ClusterInput`/`Cluster*Variables`
- All `Company*Input`, `Contact*Input`, `Customer*Input` attribute value inputs
- `Document`, `DocumentInput`, `ExternalAddress*`, `Invoice`, `InvoiceInput`
- `Log`, `LogInput`, `Notification`, `NotificationInput`
- `OrderInput`, `PaymentInput`, `ProductInput`, `QuoteInput`, `ShipmentInput`, `Site`, `SurchargeInput`
- All `Usergroup*`, `UserAddress*Input`

#### GraphQL files
- Queries: `addressesByUserId`, `clusterGetConfig`, `externalAddress`, `site`, `usergroup`, `usergroups`
- Mutations: `externalAddressCreate`, `externalAddressUpdate`, `userAddressCreate`, `userAddressDelete`, `userAddressUpdate`, `usergroupCreate`, `usergroupUpdate`

---

## [0.1.23] and earlier

Initial SDK release and iterative improvements prior to the 0.2.0 schema sync.
