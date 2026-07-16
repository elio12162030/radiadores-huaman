-- =============================================
-- PRUEBAS DE BASE DE DATOS - Radiadores Huamán
-- =============================================

-- 1. Usuarios registrados
SELECT name, email, role, "isActive" FROM users ORDER BY role;

-- 2. Categorías
SELECT name, slug, "isActive" FROM categories ORDER BY name;

-- 3. Marcas con cantidad de modelos
SELECT b.name AS marca, COUNT(vm.id) AS modelos
FROM brands b
LEFT JOIN vehicle_models vm ON vm."brandId" = b.id
GROUP BY b.name ORDER BY b.name;

-- 4. Productos con precio y stock
SELECT sku, name, price, stock, "minStock",
       CASE WHEN stock <= "minStock" THEN 'STOCK CRITICO' ELSE 'OK' END AS estado
FROM products ORDER BY stock ASC;

-- 5. Compatibilidades registradas
SELECT p.name AS producto, b.name AS marca, vm.name AS modelo
FROM compatibilities c
JOIN products p ON p.id = c."productId"
JOIN brands b ON b.id = c."brandId"
LEFT JOIN vehicle_models vm ON vm.id = c."vehicleModelId"
ORDER BY p.name;

-- 6. Promociones activas
SELECT p.name AS producto, p.price AS precio_original,
       pr."discountedPrice" AS precio_promo,
       pr."startDate", pr."endDate", pr."isActive"
FROM promotions pr
JOIN products p ON p.id = pr."productId";

-- 7. Movimientos de inventario
SELECT p.name AS producto, im.type, im.quantity, im.reason, im."createdAt"
FROM inventory_movements im
JOIN products p ON p.id = im."productId"
ORDER BY im."createdAt";
