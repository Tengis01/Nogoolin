import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';

const source = (path) => new URL(`../src/${path}`, import.meta.url);
const read = (path) => readFileSync(source(path), 'utf8');

test('customer account routes and wishlist modules are removed', () => {
  const retired = [
    'app/signup/page.tsx', 'app/profile/page.tsx', 'app/wishlist/page.tsx',
    'components/auth/signup-form.tsx', 'components/public/nav-account.tsx',
    'components/public/profile-form.tsx', 'components/public/inquiry-history.tsx',
    'components/public/wishlist-grid.tsx', 'components/public/save-button.tsx',
    'lib/api/cart.ts', 'lib/wishlist-store.ts',
  ];
  assert.deepEqual(retired.filter((path) => existsSync(source(path))), []);
});

test('public pages do not offer account or saved-product actions', () => {
  const publicComponents = readdirSync(source('components/public'), { recursive: true })
    .filter((path) => /\.(tsx?|css)$/.test(path));
  const offenders = publicComponents.filter((path) =>
    /\b(?:SaveButton|NavAccountLinks|saveCard|bookmark)\b|["'`]\/(?:login|signup|wishlist|profile)\b/.test(read(`components/public/${path}`)),
  );
  assert.deepEqual(offenders, []);
  assert.match(read('components/public/product-information.tsx'), /href=\{`[^`]*\/inquiry`\}/);
});

test('web login has no registration or social OAuth entry point', () => {
  const login = read('app/login/page.tsx') + read('components/auth/login-form.tsx');
  assert.doesNotMatch(login, /OAuth|\/signup/);
  for (const path of ['app/auth/callback/route.ts', 'components/auth/oauth-buttons.tsx', 'lib/oauth-providers.ts']) {
    assert.equal(existsSync(source(path)), false, path);
  }
  assert.match(login, /Админ нэвтрэх/);
  assert.match(login, /href="\/reset-password"/);
});

test('only admin credentials complete web login, with admin-only return paths', async () => {
  const action = source('app/login/actions.ts');
  assert.ok(existsSync(action), 'web login must be checked in a server action');
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (context.parentURL === action.href && specifier === '@/lib/supabase/server') {
        return { url: 'data:text/javascript,export const createClient = async () => globalThis.__nogoolinTestAuth', shortCircuit: true };
      }
      return nextResolve(specifier, context);
    },
  });
  let role = 'admin';
  let signOuts = 0;
  const user = { id: 'test-user' };
  globalThis.__nogoolinTestAuth = {
    auth: {
      signInWithPassword: async ({ password }) => password === 'valid-test-password'
        ? { data: { user }, error: null }
        : { data: { user: null }, error: new Error('invalid credentials') },
      signOut: async () => { signOuts++; return { error: null }; },
    },
    from(table) {
      assert.equal(table, 'users');
      return { select: () => ({ eq: (column, value) => {
        assert.deepEqual([column, value], ['id', user.id]);
        return { single: async () => ({ data: role === null ? null : { role } }) };
      } }) };
    },
  };
  try {
    const { signInAdmin } = await import(action.href);
    const signIn = (next, password = 'valid-test-password') => signInAdmin('admin@example.invalid', password, next);
    assert.deepEqual(await signIn('/admin/inquiries?page=2'), { destination: '/admin/inquiries?page=2' });
    for (const next of [undefined, '/', '//external.invalid', '/admin-other', '/admin/../profile', '/admin\\..\\profile', 'javascript:alert(1)']) {
      assert.deepEqual(await signIn(next), { destination: '/admin' }, next);
    }
    const invalid = await signIn('/admin', 'invalid-test-password');
    assert.deepEqual(invalid, { error: 'И-мэйл эсвэл нууц үг буруу байна' });
    assert.equal(signOuts, 0);
    for (role of ['customer', 'delivery_staff', null]) {
      assert.deepEqual(await signIn('/admin'), invalid, String(role));
    }
    assert.equal(signOuts, 3);
  } finally {
    hooks.deregister();
    delete globalThis.__nogoolinTestAuth;
  }
});
