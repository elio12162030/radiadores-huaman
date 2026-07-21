const test = require('node:test');
const assert = require('node:assert/strict');

const { RegisterCustomerUseCase } = require('../dist/application/auth/RegisterCustomerUseCase');
const { LoginUseCase } = require('../dist/application/auth/LoginUseCase');
const { RefreshTokenUseCase } = require('../dist/application/auth/RefreshTokenUseCase');
const { ResetPasswordUseCase } = require('../dist/application/auth/ResetPasswordUseCase');
const { MergeCartUseCase } = require('../dist/application/cart/MergeCartUseCase');
const { CryptoService } = require('../dist/infrastructure/services/CryptoService');
const { JwtService } = require('../dist/infrastructure/services/JwtService');

function createUserRepo(overrides = {}) {
  const calls = {
    created: [],
    updated: [],
    loginAttempts: [],
  };

  return {
    calls,
    findById: async () => null,
    findByEmail: async () => null,
    create: async (data) => {
      calls.created.push(data);
      return {
        id: 'user-1',
        name: data.name,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone ?? null,
        password: data.password,
        role: data.role,
        isActive: true,
        loginAttempts: 0,
        lockedUntil: null,
      };
    },
    update: async (id, data) => {
      calls.updated.push({ id, data });
      return { id, ...data };
    },
    updateLoginAttempts: async (id, attempts, lockedUntil) => {
      calls.loginAttempts.push({ id, attempts, lockedUntil });
    },
    findAll: async () => ({ data: [], total: 0 }),
    countByRole: async () => 0,
    ...overrides,
  };
}

function createAuthRepo(overrides = {}) {
  const calls = {
    refreshTokens: [],
    revokedTokens: [],
    revokedAll: [],
    passwordResets: [],
    markedUsed: [],
  };

  return {
    calls,
    createRefreshToken: async (userId, token, expiresAt) => {
      calls.refreshTokens.push({ userId, token, expiresAt });
      return { id: 'refresh-1', userId, token, expiresAt, isRevoked: false };
    },
    findRefreshToken: async () => null,
    revokeRefreshToken: async (id) => {
      calls.revokedTokens.push(id);
    },
    revokeAllUserTokens: async (userId) => {
      calls.revokedAll.push(userId);
    },
    revokeAllExcept: async () => undefined,
    createPasswordReset: async (userId, token, expiresAt) => {
      calls.passwordResets.push({ userId, token, expiresAt });
      return { id: 'reset-1', userId, token, expiresAt, usedAt: null };
    },
    findPasswordReset: async () => null,
    markPasswordResetUsed: async (id) => {
      calls.markedUsed.push(id);
    },
    ...overrides,
  };
}

function createCartRepo(overrides = {}) {
  const calls = {
    added: [],
    updated: [],
  };

  const cart = { id: 'cart-1', userId: 'user-1' };

  return {
    calls,
    getOrCreate: async () => cart,
    findByUserId: async () => ({ id: cart.id, userId: cart.userId, items: [] }),
    findItem: async () => null,
    addItem: async (cartId, productId, quantity, unitPrice) => {
      calls.added.push({ cartId, productId, quantity, unitPrice });
      return { id: 'item-1', cartId, productId, quantity, unitPrice };
    },
    updateItemQuantity: async (cartId, productId, quantity) => {
      calls.updated.push({ cartId, productId, quantity });
      return { id: 'item-1', cartId, productId, quantity };
    },
    removeItem: async () => undefined,
    clear: async () => undefined,
    ...overrides,
  };
}

function createProductRepo(product, overrides = {}) {
  return {
    findById: async () => product,
    findBySku: async () => null,
    findAll: async () => ({ data: [], total: 0 }),
    create: async (data) => ({ id: 'product-1', ...data }),
    update: async (id, data) => ({ id, ...data }),
    delete: async () => undefined,
    updateStock: async () => product,
    hasOrders: async () => false,
    ...overrides,
  };
}

test('RegisterCustomerUseCase creates a customer with hashed password and refresh token', async () => {
  const userRepo = createUserRepo();
  const authRepo = createAuthRepo();
  const cryptoService = {
    hashPassword: async () => 'hashed-password',
    generateRandomToken: () => 'refresh-token-1',
    comparePassword: async () => true,
  };
  const jwtService = {
    generateAccessToken: () => 'access-token-1',
  };
  const useCase = new RegisterCustomerUseCase(userRepo, authRepo, cryptoService, jwtService);

  const result = await useCase.execute({
    name: 'Juan',
    lastName: 'Perez',
    email: 'juan@example.com',
    phone: '999888777',
    password: 'Secret123',
  });

  assert.equal(result.user.role, 'CUSTOMER');
  assert.equal(result.accessToken, 'access-token-1');
  assert.equal(result.refreshToken, 'refresh-token-1');
  assert.deepEqual(userRepo.calls.created, [
    {
      name: 'Juan',
      lastName: 'Perez',
      email: 'juan@example.com',
      phone: '999888777',
      password: 'hashed-password',
      role: 'CUSTOMER',
    },
  ]);
  assert.equal(authRepo.calls.refreshTokens.length, 1);
  assert.equal(authRepo.calls.refreshTokens[0].userId, 'user-1');
});

test('LoginUseCase returns tokens and resets login attempts on success', async () => {
  const userRepo = createUserRepo({
    findByEmail: async () => ({
      id: 'user-1',
      name: 'Juan',
      lastName: 'Perez',
      email: 'juan@example.com',
      password: 'hashed-password',
      role: 'CUSTOMER',
      isActive: true,
      loginAttempts: 2,
      lockedUntil: null,
    }),
  });
  const authRepo = createAuthRepo();
  const cryptoService = {
    comparePassword: async () => true,
    generateRandomToken: () => 'refresh-token-2',
    hashPassword: async () => 'hashed-password',
  };
  const jwtService = {
    generateAccessToken: () => 'access-token-2',
  };
  const useCase = new LoginUseCase(userRepo, authRepo, cryptoService, jwtService);

  const result = await useCase.execute({
    email: 'juan@example.com',
    password: 'Secret123',
  });

  assert.equal(result.accessToken, 'access-token-2');
  assert.equal(result.refreshToken, 'refresh-token-2');
  assert.deepEqual(userRepo.calls.loginAttempts, [
    { id: 'user-1', attempts: 0, lockedUntil: null },
  ]);
  assert.equal(userRepo.calls.updated.length, 1);
  assert.equal(authRepo.calls.refreshTokens.length, 1);
});

test('LoginUseCase locks the account after five failed attempts', async () => {
  const userRepo = createUserRepo({
    findByEmail: async () => ({
      id: 'user-1',
      name: 'Juan',
      lastName: 'Perez',
      email: 'juan@example.com',
      password: 'hashed-password',
      role: 'CUSTOMER',
      isActive: true,
      loginAttempts: 4,
      lockedUntil: null,
    }),
  });
  const authRepo = createAuthRepo();
  const cryptoService = {
    comparePassword: async () => false,
    generateRandomToken: () => 'refresh-token-2',
    hashPassword: async () => 'hashed-password',
  };
  const jwtService = {
    generateAccessToken: () => 'access-token-2',
  };
  const useCase = new LoginUseCase(userRepo, authRepo, cryptoService, jwtService);

  await assert.rejects(
    () => useCase.execute({ email: 'juan@example.com', password: 'wrong-password' }),
    (error) => error.code === 'FORBIDDEN' && /Cuenta bloqueada/i.test(error.message)
  );

  assert.equal(userRepo.calls.loginAttempts.length, 1);
  assert.equal(userRepo.calls.loginAttempts[0].attempts, 5);
  assert.ok(userRepo.calls.loginAttempts[0].lockedUntil instanceof Date);
});

test('RefreshTokenUseCase rotates tokens and revokes the old refresh token', async () => {
  const userRepo = createUserRepo({
    findById: async () => ({
      id: 'user-1',
      name: 'Juan',
      lastName: 'Perez',
      email: 'juan@example.com',
      role: 'CUSTOMER',
      isActive: true,
    }),
  });
  const authRepo = createAuthRepo({
    findRefreshToken: async () => ({
      id: 'refresh-1',
      userId: 'user-1',
      token: 'refresh-token-1',
      expiresAt: new Date(Date.now() + 60_000),
      isRevoked: false,
    }),
  });
  const cryptoService = {
    generateRandomToken: () => 'refresh-token-2',
  };
  const jwtService = {
    generateAccessToken: () => 'access-token-2',
  };
  const useCase = new RefreshTokenUseCase(authRepo, userRepo, jwtService, cryptoService);

  const result = await useCase.execute('refresh-token-1');

  assert.equal(result.accessToken, 'access-token-2');
  assert.equal(result.refreshToken, 'refresh-token-2');
  assert.deepEqual(authRepo.calls.revokedTokens, ['refresh-1']);
  assert.equal(authRepo.calls.refreshTokens.length, 1);
});

test('ResetPasswordUseCase updates the password and revokes active sessions', async () => {
  const userRepo = createUserRepo();
  const authRepo = createAuthRepo({
    findPasswordReset: async () => ({
      id: 'reset-1',
      userId: 'user-1',
      token: 'reset-token-1',
      expiresAt: new Date(Date.now() + 60_000),
      usedAt: null,
    }),
  });
  const cryptoService = {
    hashPassword: async () => 'new-hashed-password',
  };
  const useCase = new ResetPasswordUseCase(userRepo, authRepo, cryptoService);

  await useCase.execute({
    token: 'reset-token-1',
    password: 'NewSecret123',
  });

  assert.deepEqual(userRepo.calls.updated, [
    {
      id: 'user-1',
      data: { password: 'new-hashed-password' },
    },
  ]);
  assert.deepEqual(authRepo.calls.markedUsed, ['reset-1']);
  assert.deepEqual(authRepo.calls.revokedAll, ['user-1']);
});

test('MergeCartUseCase merges guest items into the user cart and caps by stock', async () => {
  const cartRepo = createCartRepo({
    findItem: async (cartId, productId) => {
      if (productId === 'product-1') {
        return { id: 'item-1', cartId, productId, quantity: 3 };
      }
      return null;
    },
    findByUserId: async () => ({
      id: 'cart-1',
      userId: 'user-1',
      items: [
        { id: 'item-1', productId: 'product-1', quantity: 5, unitPrice: 180 },
        { id: 'item-2', productId: 'product-2', quantity: 2, unitPrice: 250 },
      ],
    }),
  });
  const productRepo = createProductRepo(null, {
    findById: async (productId) => {
      if (productId === 'product-1') {
        return {
          id: 'product-1',
          price: 200,
          stock: 5,
          isActive: true,
          promotion: {
            discountedPrice: 150,
            startDate: new Date(Date.now() - 60_000),
            endDate: new Date(Date.now() + 60_000),
            isActive: true,
          },
        };
      }

      return {
        id: 'product-2',
        price: 250,
        stock: 10,
        isActive: false,
        promotion: null,
      };
    },
  });
  const useCase = new MergeCartUseCase(cartRepo, productRepo);

  const result = await useCase.execute('user-1', [
    { productId: 'product-1', quantity: 4 },
    { productId: 'product-2', quantity: 2 },
  ]);

  assert.deepEqual(cartRepo.calls.updated, [
    {
      cartId: 'cart-1',
      productId: 'product-1',
      quantity: 5,
    },
  ]);
  assert.deepEqual(cartRepo.calls.added, []);
  assert.equal(result.userId, 'user-1');
});

test('CryptoService hashes passwords and compares them correctly', async () => {
  const cryptoService = new CryptoService();
  const hash = await cryptoService.hashPassword('Secret123');

  assert.notEqual(hash, 'Secret123');
  assert.equal(await cryptoService.comparePassword('Secret123', hash), true);
  assert.equal(await cryptoService.comparePassword('Wrong123', hash), false);
  assert.equal(typeof cryptoService.generateRandomToken(), 'string');
});

test('JwtService signs and verifies access tokens', () => {
  const previousSecret = process.env.JWT_SECRET;
  const previousAccess = process.env.JWT_EXPIRES_IN;
  const previousRefresh = process.env.REFRESH_TOKEN_EXPIRES_IN;

  process.env.JWT_SECRET = 'unit-test-secret-unit-test-secret';
  process.env.JWT_EXPIRES_IN = '15m';
  process.env.REFRESH_TOKEN_EXPIRES_IN = '7d';

  try {
    const jwtService = new JwtService();
    const token = jwtService.generateAccessToken({ sub: 'user-1', role: 'CUSTOMER' });
    const payload = jwtService.verifyToken(token);

    assert.equal(payload.sub, 'user-1');
    assert.equal(payload.role, 'CUSTOMER');
  } finally {
    process.env.JWT_SECRET = previousSecret;
    process.env.JWT_EXPIRES_IN = previousAccess;
    process.env.REFRESH_TOKEN_EXPIRES_IN = previousRefresh;
  }
});
