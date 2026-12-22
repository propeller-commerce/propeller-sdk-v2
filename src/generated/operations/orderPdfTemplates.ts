/* Auto-generated. Do not edit. */
export const document: string = `fragment OrderPdfTemplateOptionFields on OrderPdfTemplateOption {
  id
  names {
    ...LocalizedStringFields
  }
  isDefaultOrderPdf
  isDefaultQuotePdf
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

query orderPdfTemplates {
  orderPdfTemplates {
    ...OrderPdfTemplateOptionFields
  }
}`;
