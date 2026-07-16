import { PrismaClient, UserRole, InventoryMovementType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // ─────────────────────────────────────────────────────────────────────
  // 1. Super Admin User
  // ─────────────────────────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash('Admin1234!', 12);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@radiadores-huaman.com' },
    update: {},
    create: {
      name: 'Super',
      lastName: 'Admin',
      email: 'superadmin@radiadores-huaman.com',
      password: passwordHash,
      role: UserRole.SUPER_ADMIN,
      isActive: true,
    },
  });
  console.log('✅ Super Admin creado:', superAdmin.email);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@radiadores-huaman.com' },
    update: {},
    create: {
      name: 'Carlos',
      lastName: 'Huamán',
      email: 'admin@radiadores-huaman.com',
      password: passwordHash,
      role: UserRole.ADMIN,
      isActive: true,
    },
  });
  console.log('✅ Admin creado:', admin.email);

  const customer = await prisma.user.upsert({
    where: { email: 'cliente@example.com' },
    update: {},
    create: {
      name: 'Juan',
      lastName: 'Pérez',
      email: 'cliente@example.com',
      password: passwordHash,
      phone: '987654321',
      role: UserRole.CUSTOMER,
      isActive: true,
    },
  });
  console.log('✅ Cliente demo creado:', customer.email);

  // ─────────────────────────────────────────────────────────────────────
  // 2. Categories
  // ─────────────────────────────────────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'radiadores' },
      update: {},
      create: {
        name: 'Radiadores',
        slug: 'radiadores',
        description: 'Radiadores para todo tipo de vehículos',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'intercoolers' },
      update: {},
      create: {
        name: 'Intercoolers',
        slug: 'intercoolers',
        description: 'Intercoolers y enfriadores de carga',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'condensadores' },
      update: {},
      create: {
        name: 'Condensadores',
        slug: 'condensadores',
        description: 'Condensadores de aire acondicionado',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'enfriadores-de-aceite' },
      update: {},
      create: {
        name: 'Enfriadores de Aceite',
        slug: 'enfriadores-de-aceite',
        description: 'Enfriadores de aceite de motor y transmisión',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'repuestos' },
      update: {},
      create: {
        name: 'Repuestos y Accesorios',
        slug: 'repuestos',
        description: 'Repuestos y accesorios para radiadores',
        isActive: true,
      },
    }),
  ]);
  console.log(`✅ ${categories.length} categorías creadas`);

  // ─────────────────────────────────────────────────────────────────────
  // 3. Brands and Vehicle Models
  // ─────────────────────────────────────────────────────────────────────
  const toyota = await prisma.brand.upsert({
    where: { name: 'Toyota' },
    update: {},
    create: {
      name: 'Toyota',
      isActive: true,
      vehicleModels: {
        create: [
          { name: 'Corolla', year: '2018-2024' },
          { name: 'Hilux', year: '2015-2024' },
          { name: 'Land Cruiser', year: '2010-2024' },
          { name: 'RAV4', year: '2016-2024' },
          { name: 'Fortuner', year: '2014-2024' },
        ],
      },
    },
    include: { vehicleModels: true },
  });

  const nissan = await prisma.brand.upsert({
    where: { name: 'Nissan' },
    update: {},
    create: {
      name: 'Nissan',
      isActive: true,
      vehicleModels: {
        create: [
          { name: 'Frontier', year: '2015-2024' },
          { name: 'Patrol', year: '2012-2024' },
          { name: 'X-Trail', year: '2018-2024' },
          { name: 'Sentra', year: '2016-2023' },
        ],
      },
    },
    include: { vehicleModels: true },
  });

  const hyundai = await prisma.brand.upsert({
    where: { name: 'Hyundai' },
    update: {},
    create: {
      name: 'Hyundai',
      isActive: true,
      vehicleModels: {
        create: [
          { name: 'Tucson', year: '2016-2024' },
          { name: 'Santa Fe', year: '2018-2024' },
          { name: 'Elantra', year: '2017-2024' },
        ],
      },
    },
    include: { vehicleModels: true },
  });

  console.log(`✅ Marcas creadas: Toyota, Nissan, Hyundai con modelos`);

  // ─────────────────────────────────────────────────────────────────────
  // 4. Products
  // ─────────────────────────────────────────────────────────────────────
  const radiadorCategory = categories[0];
  const intercoolerCategory = categories[1];

  const product1 = await prisma.product.upsert({
    where: { sku: 'RAD-TOY-HIL-001' },
    update: {},
    create: {
      sku: 'RAD-TOY-HIL-001',
      name: 'Radiador Toyota Hilux 2.5 / 3.0 Diesel (2015-2023)',
      description: 'Radiador de aluminio de alto rendimiento compatible con Toyota Hilux 2.5 y 3.0 Diesel, años 2015 al 2023. Fabricado con aleación de aluminio aeronáutico, garantía de 12 meses.',
      price: 580.00,
      stock: 15,
      minStock: 3,
      categoryId: radiadorCategory.id,
      brandId: toyota.id,
      weight: 4.5,
      dimensions: '60x45x3.5 cm',
      isActive: true,
    },
  });

  const product2 = await prisma.product.upsert({
    where: { sku: 'RAD-NIS-FRO-001' },
    update: {},
    create: {
      sku: 'RAD-NIS-FRO-001',
      name: 'Radiador Nissan Frontier 2.5 Diesel (2015-2024)',
      description: 'Radiador para Nissan Frontier 2.5 Diesel. Material: Aluminio con tanques de plástico reforzado. Incluye tapón de radiador.',
      price: 520.00,
      stock: 8,
      minStock: 3,
      categoryId: radiadorCategory.id,
      brandId: nissan.id,
      weight: 4.2,
      dimensions: '58x42x3.5 cm',
      isActive: true,
    },
  });

  const product3 = await prisma.product.upsert({
    where: { sku: 'INT-TOY-HIL-001' },
    update: {},
    create: {
      sku: 'INT-TOY-HIL-001',
      name: 'Intercooler Toyota Hilux 2.5 / 3.0 Diesel (2015-2023)',
      description: 'Intercooler de aluminio para Toyota Hilux. Mejora el rendimiento del motor turbodiesel reduciendo la temperatura del aire de admisión.',
      price: 420.00,
      stock: 6,
      minStock: 2,
      categoryId: intercoolerCategory.id,
      brandId: toyota.id,
      weight: 3.8,
      dimensions: '55x20x8 cm',
      isActive: true,
    },
  });

  const product4 = await prisma.product.upsert({
    where: { sku: 'RAD-HYU-TUC-001' },
    update: {},
    create: {
      sku: 'RAD-HYU-TUC-001',
      name: 'Radiador Hyundai Tucson 2.0 / 2.5 (2016-2024)',
      description: 'Radiador de aluminio para Hyundai Tucson. Compatible con motores 2.0 y 2.5 gasolina/diesel. Alta durabilidad.',
      price: 490.00,
      stock: 2, // Critical stock for testing
      minStock: 3,
      categoryId: radiadorCategory.id,
      brandId: hyundai.id,
      weight: 4.0,
      dimensions: '56x42x3.2 cm',
      isActive: true,
    },
  });

  const product5 = await prisma.product.upsert({
    where: { sku: 'RAD-TOY-COR-001' },
    update: {},
    create: {
      sku: 'RAD-TOY-COR-001',
      name: 'Radiador Toyota Corolla 1.8 / 2.0 (2018-2024)',
      description: 'Radiador para Toyota Corolla generaciones E210 (2018 en adelante). Material aluminio con tanques de plástico reforzado de alta temperatura.',
      price: 380.00,
      stock: 12,
      minStock: 3,
      categoryId: radiadorCategory.id,
      brandId: toyota.id,
      weight: 3.6,
      dimensions: '52x38x3.0 cm',
      isActive: true,
    },
  });

  console.log(`✅ 5 productos de demostración creados`);

  // ─────────────────────────────────────────────────────────────────────
  // 5. Compatibilities
  // ─────────────────────────────────────────────────────────────────────
  const hiluxModel = toyota.vehicleModels.find(m => m.name === 'Hilux');
  const corollaModel = toyota.vehicleModels.find(m => m.name === 'Corolla');
  const frontierModel = nissan.vehicleModels.find(m => m.name === 'Frontier');
  const tucsonModel = hyundai.vehicleModels.find(m => m.name === 'Tucson');

  if (hiluxModel) {
    await prisma.compatibility.upsert({
      where: { productId_brandId_vehicleModelId: { productId: product1.id, brandId: toyota.id, vehicleModelId: hiluxModel.id } },
      update: {},
      create: { productId: product1.id, brandId: toyota.id, vehicleModelId: hiluxModel.id },
    });
    await prisma.compatibility.upsert({
      where: { productId_brandId_vehicleModelId: { productId: product3.id, brandId: toyota.id, vehicleModelId: hiluxModel.id } },
      update: {},
      create: { productId: product3.id, brandId: toyota.id, vehicleModelId: hiluxModel.id },
    });
  }
  if (corollaModel) {
    await prisma.compatibility.upsert({
      where: { productId_brandId_vehicleModelId: { productId: product5.id, brandId: toyota.id, vehicleModelId: corollaModel.id } },
      update: {},
      create: { productId: product5.id, brandId: toyota.id, vehicleModelId: corollaModel.id },
    });
  }
  if (frontierModel) {
    await prisma.compatibility.upsert({
      where: { productId_brandId_vehicleModelId: { productId: product2.id, brandId: nissan.id, vehicleModelId: frontierModel.id } },
      update: {},
      create: { productId: product2.id, brandId: nissan.id, vehicleModelId: frontierModel.id },
    });
  }
  if (tucsonModel) {
    await prisma.compatibility.upsert({
      where: { productId_brandId_vehicleModelId: { productId: product4.id, brandId: hyundai.id, vehicleModelId: tucsonModel.id } },
      update: {},
      create: { productId: product4.id, brandId: hyundai.id, vehicleModelId: tucsonModel.id },
    });
  }

  console.log('✅ Compatibilidades de vehículos registradas');

  // ─────────────────────────────────────────────────────────────────────
  // 6. Promotion (demo)
  // ─────────────────────────────────────────────────────────────────────
  const existingPromo = await prisma.promotion.findUnique({
    where: { productId: product5.id },
  });

  if (!existingPromo) {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 14); // 14 days promo

    await prisma.promotion.create({
      data: {
        productId: product5.id,
        discountedPrice: 320.00,
        startDate,
        endDate,
        isActive: true,
      },
    });
    console.log('✅ Promoción demo creada para Radiador Toyota Corolla');
  }

  // ─────────────────────────────────────────────────────────────────────
  // 7. Initial inventory movements log
  // ─────────────────────────────────────────────────────────────────────
  const products = [product1, product2, product3, product4, product5];
  for (const product of products) {
    const existing = await prisma.inventoryMovement.findFirst({
      where: { productId: product.id, type: InventoryMovementType.IN },
    });
    if (!existing) {
      await prisma.inventoryMovement.create({
        data: {
          productId: product.id,
          userId: superAdmin.id,
          type: InventoryMovementType.IN,
          quantity: product.stock,
          reason: 'Stock inicial de apertura de sistema',
        },
      });
    }
  }
  console.log('✅ Movimientos de inventario iniciales registrados');

  console.log('\n🎉 Seed completado exitosamente!');
  console.log('\n📋 Credenciales de acceso:');
  await Promise.all([
    prisma.notification.upsert({
      where: { code: 'NT-001' },
      update: {},
      create: { code: 'NT-001', title: 'Stock critico detectado', type: 'Inventario', priority: 'Alta', status: 'Pendiente' },
    }),
    prisma.notification.upsert({
      where: { code: 'NT-002' },
      update: {},
      create: { code: 'NT-002', title: 'Nuevo pedido recibido', type: 'Pedido', priority: 'Media', status: 'Leida' },
    }),
    prisma.notification.upsert({
      where: { code: 'NT-003' },
      update: {},
      create: { code: 'NT-003', title: 'Producto actualizado', type: 'Catalogo', priority: 'Baja', status: 'Leida' },
    }),
    prisma.notification.upsert({
      where: { code: 'NT-004' },
      update: {},
      create: { code: 'NT-004', title: 'Usuario administrador creado', type: 'Usuarios', priority: 'Media', status: 'Pendiente' },
    }),
  ]);

  await Promise.all([
    prisma.auditLog.upsert({
      where: { code: 'AU-001' },
      update: {},
      create: { code: 'AU-001', userName: 'Super Admin', action: 'Actualizo producto', module: 'Productos', result: 'Correcto' },
    }),
    prisma.auditLog.upsert({
      where: { code: 'AU-002' },
      update: {},
      create: { code: 'AU-002', userName: 'Admin Ventas', action: 'Cambio estado de pedido', module: 'Pedidos', result: 'Correcto' },
    }),
    prisma.auditLog.upsert({
      where: { code: 'AU-003' },
      update: {},
      create: { code: 'AU-003', userName: 'Super Admin', action: 'Inicio sesion', module: 'Acceso', result: 'Correcto' },
    }),
    prisma.auditLog.upsert({
      where: { code: 'AU-004' },
      update: {},
      create: { code: 'AU-004', userName: 'Admin Stock', action: 'Intento eliminar usuario', module: 'Usuarios', result: 'Bloqueado' },
    }),
  ]);

  await Promise.all([
    prisma.systemSetting.upsert({
      where: { key: 'store.name' },
      update: {},
      create: { key: 'store.name', value: 'Radiadores Huaman', area: 'Tienda', updatedBy: 'Super Admin' },
    }),
    prisma.systemSetting.upsert({
      where: { key: 'inventory.stock_alert_rule' },
      update: {},
      create: { key: 'inventory.stock_alert_rule', value: 'Stock menor o igual al minimo', area: 'Notificaciones', updatedBy: 'Admin Stock' },
    }),
    prisma.systemSetting.upsert({
      where: { key: 'payments.methods' },
      update: {},
      create: { key: 'payments.methods', value: 'Efectivo, Transferencia, Tarjeta, Yape, Plin', area: 'Pagos', updatedBy: 'Super Admin' },
    }),
    prisma.systemSetting.upsert({
      where: { key: 'security.audit_log' },
      update: {},
      create: { key: 'security.audit_log', value: 'Acciones administrativas', area: 'Seguridad', updatedBy: 'Super Admin' },
    }),
  ]);
  console.log('Tablas administrativas sembradas: notificaciones, auditoria y configuracion');

  console.log('   Super Admin: superadmin@radiadores-huaman.com / Admin1234!');
  console.log('   Admin:       admin@radiadores-huaman.com / Admin1234!');
  console.log('   Cliente:     cliente@example.com / Admin1234!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error en el seed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
