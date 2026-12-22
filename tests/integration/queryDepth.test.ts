/**
 * The API refuses a query nested more than 10 levels deep ("exceeds maximum operation
 * depth of 10"). Schema validation does not see that limit, so a field added to a shared
 * fragment can break an operation without any other test noticing. Counted the way the
 * API counts it: the root field is level 0, fragments add nothing, `__typename` is ignored.
 */
import * as fs from 'fs';
import * as path from 'path';
import { FragmentDefinitionNode, Kind, parse, SelectionSetNode } from 'graphql';

const OPERATIONS_DIR = path.join(__dirname, '..', '..', 'src', 'generated', 'operations');
const MAX_DEPTH = 10;

// Refused by the API today. This list may only shrink.
const KNOWN_TOO_DEEP = ['machines', 'pricesheets', 'pricesheetsEffective', 'tenderAddItems'];

function depthOf(source: string): number {
  const { definitions } = parse(source);
  const fragments = new Map(
    definitions.filter((d): d is FragmentDefinitionNode => d.kind === Kind.FRAGMENT_DEFINITION).map((d) => [d.name.value, d])
  );
  const walk = (set: SelectionSetNode, level: number): number =>
    Math.max(
      ...set.selections.map((s) => {
        if (s.kind === Kind.FRAGMENT_SPREAD) return walk(fragments.get(s.name.value)!.selectionSet, level);
        if (s.kind === Kind.INLINE_FRAGMENT) return walk(s.selectionSet, level);
        if (s.name.value.startsWith('__')) return 0;
        return s.selectionSet ? walk(s.selectionSet, level + 1) : level;
      })
    );
  const operation = definitions.find((d) => d.kind === Kind.OPERATION_DEFINITION)!;
  return walk((operation as { selectionSet: SelectionSetNode }).selectionSet, 0);
}

it('no operation is nested deeper than the API allows', () => {
  const tooDeep = fs
    .readdirSync(OPERATIONS_DIR)
    .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
    .map((f) => f.slice(0, -3))
    .filter((name) => depthOf(require(path.join(OPERATIONS_DIR, name)).document) > MAX_DEPTH);

  expect(tooDeep.sort()).toEqual(KNOWN_TOO_DEEP);
});
