import { BusinessRuleType } from '../enum/BusinessRuleType';
import { LocalizedString } from './LocalizedString';
import { BusinessRuleEdge } from './BusinessRuleEdge';
import { IBusinessRuleNode } from './IBusinessRuleNode';
/**
 Represents a BusinessRule Graph or Set, each business rule set consist of at least one inputNode,
  decisionTableNode and outputNode witn edges between them.
  A decisionTable can have mutiple rows, each row representing a single rule that gets executed.
 */
export interface BusinessRule {
  /** BusinessRule identifier */
  id: string | number;
  /** type field */
  type: BusinessRuleType;
  /** name field */
  name: LocalizedString[];
  /** edges field */
  edges: BusinessRuleEdge[];
  /** nodes field */
  nodes: IBusinessRuleNode[];
  /** BusinessRule date created */
  createdAt: string;
  /** BusinessRule List date modified */
  updatedAt: string;
  /** jdm field */
  jdm: any;
  /** Channel ids this rule (including all its sub-rules) applies to. Empty or omitted means the rule applies to every channel in the tenant. */
  channelIds?: number[];
  /** Whether the rule is applied. An inactive rule stays stored and editable but is skipped when rules are executed.

Rules created before this field existed are active. */
  active: boolean;
  /** Start of the period in which the rule is applied, inclusive. Null means the rule has no start. Compared with the server time in UTC when rules are executed. */
  validFrom?: string;
  /** End of the period in which the rule is applied, inclusive. Null means the rule has no end. Compared with the server time in UTC when rules are executed. */
  validUntil?: string;
  /** Human-readable description of the business rule in multiple languages. Empty when none is set. */
  description: LocalizedString[];
}