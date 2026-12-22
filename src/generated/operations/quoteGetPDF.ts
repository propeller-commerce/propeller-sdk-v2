/* Auto-generated. Do not edit. */
export const document: string = `fragment Base64FileFields on Base64File {
  base64
  contentType
  fileName
}

query quoteGetPDF(\$quoteId: Int!, \$templateId: String) {
  quoteGetPDF(orderId: \$quoteId, templateId: \$templateId) {
    ...Base64FileFields
  }
}`;
