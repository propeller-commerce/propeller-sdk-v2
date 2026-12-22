import {
  GraphQLClient,
  UserService,
  userService,
  type ContactCreateAccountVariables,
  type ContactDeleteAccountVariables,
  type RegisterContactResponse,
} from '../../src';

const okResponse = (data: any) =>
  new Response(JSON.stringify({ data }), { status: 200 });

const newClient = () =>
  new GraphQLClient({ endpoint: 'https://x.test/gql', securityMode: 'direct', apiKey: 'k' });

// Imported from the package root, typed: guards that the methods and their
// variable types are part of the public API, not just reachable via `as any`.
describe('UserService contact accounts (PWP-1106)', () => {
  let fetchSpy: jest.SpyInstance;

  beforeEach(() => {
    fetchSpy = jest.spyOn(global, 'fetch' as any);
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  const sent = () => JSON.parse(fetchSpy.mock.calls[0][1].body as string);

  it('createContactAccount() sends contactCreateAccount and returns RegisterContactResponse', async () => {
    const payload = { contact: { contactId: 42 }, session: { accessToken: 't' } };
    fetchSpy.mockResolvedValueOnce(okResponse({ contactCreateAccount: payload }));
    const variables: ContactCreateAccountVariables = { id: 42, input: { password: 'Secret123!', notes: 'Login granted by the authorization manager' } };

    const result: RegisterContactResponse = await new UserService(newClient()).createContactAccount(variables);

    expect(result).toEqual(payload);
    expect(sent().operationName).toBe('contactCreateAccount');
    expect(sent().query).toMatch(/mutation contactCreateAccount\(/);
    expect(sent().variables).toEqual(variables);
  });

  it('deleteContactAccount() sends contactDeleteAccount and returns the boolean', async () => {
    fetchSpy.mockResolvedValueOnce(okResponse({ contactDeleteAccount: true }));
    const variables: ContactDeleteAccountVariables = { id: 42 };

    const result: boolean = await userService(newClient()).deleteContactAccount(variables);

    expect(result).toBe(true);
    expect(sent().operationName).toBe('contactDeleteAccount');
    expect(sent().query).toMatch(/mutation contactDeleteAccount\(/);
    expect(sent().variables).toEqual({ id: 42 });
  });
});
