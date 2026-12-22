import { BusinessRuleExpressionTypes } from '../enum/BusinessRuleExpressionTypes';
import { LocalizedString } from './LocalizedString';
import { BusinessRuleActionField } from './BusinessRuleActionField';
/**
 Represents a business rule field definition
 */
export interface BusinessRuleFieldDefinition {
  /** The ID for this field definition */
  id: string | number;
  /** The descriptive name of the field */
  name: LocalizedString[];
  /** The expected path to the field in the input payload */
  path: string;
  /** The expected type of the field */
  type: BusinessRuleExpressionTypes;
  /** The actionable sub-fields when the type is 'complex' */
  fields?: BusinessRuleActionField[];
  /** The potential sub-fields when the type is 'complex' */
  expressions?: BusinessRuleFieldDefinition[];
  /** Attribute classes whose attribute descriptions this field's attributes come from, for fields of type 'attribute'.
Use them to look up the attribute names, value types and allowed values to offer (attributeDescriptions(attributeClass: ...)).
A user's attributes are customer or contact attributes depending on the user, so user fields list both. */
  attributeClasses?: string[];
}