/* Auto-generated. Do not edit. */
export const document: string = `fragment EventActionConfigOptionFields on EventActionConfigOption {
  id
  trigger
  action
  names {
    ...LocalizedStringFields
  }
  isDefault
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

query eventActionConfigOptions(\$input: EventActionConfigOptionSearchInput) {
  eventActionConfigOptions(input: \$input) {
    ...EventActionConfigOptionFields
  }
}`;
