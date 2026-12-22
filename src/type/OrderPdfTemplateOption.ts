import { LocalizedString } from './LocalizedString';
/**
 A document template that may be chosen for an order or quote PDF
 */
export interface OrderPdfTemplateOption {
  /** The id of the template in the messaging service */
  id: string;
  /** The localized names of the template */
  names: LocalizedString[];
  /** Whether this is the default template for order PDFs (`orderGetPDF` without `templateId`) */
  isDefaultOrderPdf: boolean;
  /** Whether this is the default template for quote PDFs (`quoteGetPDF` without `templateId`) */
  isDefaultQuotePdf: boolean;
}
