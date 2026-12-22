/* Auto-generated. Do not edit. */
export const document: string = `fragment EventActionConfigResponseFields on EventActionConfigResponse {
  items {
    ...IEventActionConfigFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment IEventActionConfigFields on IEventActionConfig {
  id
  trigger
  code
  createdAt
  lastModifiedAt
  createdBy
  lastModifiedBy
  names {
    ...LocalizedStringFields
  }
  channelIds
  isDefault
  ... on EventToEmailConfig {
    ...EventToEmailConfigFields
  }
  ... on EventToWebHookConfig {
    ...EventToWebHookConfigFields
  }
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

fragment EventToEmailConfigFields on EventToEmailConfig {
  id
  trigger
  code
  createdAt
  lastModifiedAt
  createdBy
  lastModifiedBy
  names {
    ...LocalizedStringFields
  }
  channelIds
  emailTemplateId
  isDefault
}

fragment EventToWebHookConfigFields on EventToWebHookConfig {
  id
  trigger
  code
  createdAt
  lastModifiedAt
  createdBy
  lastModifiedBy
  names {
    ...LocalizedStringFields
  }
  channelIds
  url
  signatureSalt
  basicAuthUsername
  isDefault
  hasSignatureSalt
  hasBasicAuth
}

query eventActionConfigs(\$input: EventActionConfigSearchInput!) {
  eventActionConfigs(input: \$input) {
    ...EventActionConfigResponseFields
  }
}`;
