// Repositories
import { PrismaUserRepository } from '@infrastructure/repositories/PrismaUserRepository';
import { PrismaProductRepository } from '@infrastructure/repositories/PrismaProductRepository';
import { PrismaOrderRepository } from '@infrastructure/repositories/PrismaOrderRepository';
import { PrismaCartRepository } from '@infrastructure/repositories/PrismaCartRepository';
import { PrismaCategoryRepository } from '@infrastructure/repositories/PrismaCategoryRepository';
import { PrismaBrandRepository } from '@infrastructure/repositories/PrismaBrandRepository';
import { PrismaInventoryRepository } from '@infrastructure/repositories/PrismaInventoryRepository';
import { PrismaQuoteRepository } from '@infrastructure/repositories/PrismaQuoteRepository';
import { PrismaPromotionRepository } from '@infrastructure/repositories/PrismaPromotionRepository';
import { PrismaAuthRepository } from '@infrastructure/repositories/PrismaAuthRepository';
import { PrismaProductImageRepository } from '@infrastructure/repositories/PrismaProductImageRepository';

// Services
import { JwtService } from '@infrastructure/services/JwtService';
import { CryptoService } from '@infrastructure/services/CryptoService';
import { EmailService } from '@infrastructure/services/EmailService';
import { CloudinaryService } from '@infrastructure/services/CloudinaryService';

// Use Cases
import { RegisterCustomerUseCase } from '@application/auth/RegisterCustomerUseCase';
import { LoginUseCase } from '@application/auth/LoginUseCase';
import { LogoutUseCase } from '@application/auth/LogoutUseCase';
import { RefreshTokenUseCase } from '@application/auth/RefreshTokenUseCase';
import { ForgotPasswordUseCase } from '@application/auth/ForgotPasswordUseCase';
import { ResetPasswordUseCase } from '@application/auth/ResetPasswordUseCase';

import { GetProductCatalogUseCase } from '@application/products/GetProductCatalogUseCase';
import { GetProductByIdUseCase } from '@application/products/GetProductByIdUseCase';
import { CreateProductUseCase } from '@application/products/CreateProductUseCase';
import { UpdateProductUseCase } from '@application/products/UpdateProductUseCase';
import { DeleteProductUseCase } from '@application/products/DeleteProductUseCase';
import { ToggleProductStatusUseCase } from '@application/products/ToggleProductStatusUseCase';

import { GetCategoriesUseCase } from '@application/categories/GetCategoriesUseCase';
import { CreateCategoryUseCase } from '@application/categories/CreateCategoryUseCase';
import { UpdateCategoryUseCase } from '@application/categories/UpdateCategoryUseCase';
import { DeleteCategoryUseCase } from '@application/categories/DeleteCategoryUseCase';

import { GetBrandsUseCase } from '@application/brands/GetBrandsUseCase';
import { CreateBrandUseCase } from '@application/brands/CreateBrandUseCase';
import { UpdateBrandUseCase } from '@application/brands/UpdateBrandUseCase';
import { DeleteBrandUseCase } from '@application/brands/DeleteBrandUseCase';
import { CreateVehicleModelUseCase } from '@application/brands/CreateVehicleModelUseCase';
import { DeleteVehicleModelUseCase } from '@application/brands/DeleteVehicleModelUseCase';

import { GetCartUseCase } from '@application/cart/GetCartUseCase';
import { AddToCartUseCase } from '@application/cart/AddToCartUseCase';
import { UpdateCartItemUseCase } from '@application/cart/UpdateCartItemUseCase';
import { RemoveFromCartUseCase } from '@application/cart/RemoveFromCartUseCase';
import { ClearCartUseCase } from '@application/cart/ClearCartUseCase';
import { MergeCartUseCase } from '@application/cart/MergeCartUseCase';

import { CreateOrderUseCase } from '@application/orders/CreateOrderUseCase';
import { GetOrdersByUserUseCase } from '@application/orders/GetOrdersByUserUseCase';
import { GetOrderByIdUseCase } from '@application/orders/GetOrderByIdUseCase';
import { CancelOrderUseCase } from '@application/orders/CancelOrderUseCase';
import { GetAllOrdersUseCase } from '@application/orders/GetAllOrdersUseCase';
import { UpdateOrderStatusUseCase } from '@application/orders/UpdateOrderStatusUseCase';
import { ExportOrdersCsvUseCase } from '@application/orders/ExportOrdersCsvUseCase';

import { CreateQuoteUseCase } from '@application/quotes/CreateQuoteUseCase';
import { GetQuotesByUserUseCase } from '@application/quotes/GetQuotesByUserUseCase';
import { GetAllQuotesUseCase } from '@application/quotes/GetAllQuotesUseCase';
import { RespondQuoteUseCase } from '@application/quotes/RespondQuoteUseCase';
import { ApproveQuoteUseCase } from '@application/quotes/ApproveQuoteUseCase';
import { RejectQuoteUseCase } from '@application/quotes/RejectQuoteUseCase';

import { GetInventoryUseCase } from '@application/inventory/GetInventoryUseCase';
import { GetInventoryAlertsUseCase } from '@application/inventory/GetInventoryAlertsUseCase';
import { GetInventoryMovementsUseCase } from '@application/inventory/GetInventoryMovementsUseCase';
import { AdjustStockUseCase } from '@application/inventory/AdjustStockUseCase';

import { GetActivePromotionsUseCase } from '@application/promotions/GetActivePromotionsUseCase';
import { CreatePromotionUseCase } from '@application/promotions/CreatePromotionUseCase';
import { UpdatePromotionUseCase } from '@application/promotions/UpdatePromotionUseCase';
import { DeletePromotionUseCase } from '@application/promotions/DeletePromotionUseCase';

import { GetDashboardUseCase } from '@application/reports/GetDashboardUseCase';
import { GetSalesReportUseCase } from '@application/reports/GetSalesReportUseCase';
import { GetTopProductsUseCase } from '@application/reports/GetTopProductsUseCase';

import { GetUsersUseCase } from '@application/users/GetUsersUseCase';
import { GetUserByIdUseCase } from '@application/users/GetUserByIdUseCase';
import { UpdateProfileUseCase } from '@application/users/UpdateProfileUseCase';
import { ChangePasswordUseCase } from '@application/users/ChangePasswordUseCase';
import { CreateAdminUseCase } from '@application/users/CreateAdminUseCase';
import { ToggleUserStatusUseCase } from '@application/users/ToggleUserStatusUseCase';

// Instanciate Infrastructure Layer
const userRepo = new PrismaUserRepository();
const productRepo = new PrismaProductRepository();
const orderRepo = new PrismaOrderRepository();
const cartRepo = new PrismaCartRepository();
const categoryRepo = new PrismaCategoryRepository();
const brandRepo = new PrismaBrandRepository();
const inventoryRepo = new PrismaInventoryRepository();
const quoteRepo = new PrismaQuoteRepository();
const promotionRepo = new PrismaPromotionRepository();
const authRepo = new PrismaAuthRepository();
const productImageRepo = new PrismaProductImageRepository();

const jwtService = new JwtService();
const cryptoService = new CryptoService();
const emailService = new EmailService();
const cloudinaryService = new CloudinaryService();

// Instanciate Application Layer Use Cases
export const registerCustomerUseCase = new RegisterCustomerUseCase(userRepo, authRepo, cryptoService, jwtService);
export const loginUseCase = new LoginUseCase(userRepo, authRepo, cryptoService, jwtService);
export const logoutUseCase = new LogoutUseCase(authRepo);
export const refreshTokenUseCase = new RefreshTokenUseCase(authRepo, userRepo, jwtService, cryptoService);
export const forgotPasswordUseCase = new ForgotPasswordUseCase(userRepo, authRepo, cryptoService, emailService);
export const resetPasswordUseCase = new ResetPasswordUseCase(userRepo, authRepo, cryptoService);

export const getProductCatalogUseCase = new GetProductCatalogUseCase(productRepo);
export const getProductByIdUseCase = new GetProductByIdUseCase(productRepo);
export const createProductUseCase = new CreateProductUseCase(productRepo, categoryRepo, brandRepo);
export const updateProductUseCase = new UpdateProductUseCase(productRepo, categoryRepo, brandRepo);
export const deleteProductUseCase = new DeleteProductUseCase(productRepo);
export const toggleProductStatusUseCase = new ToggleProductStatusUseCase(productRepo);

export const getCategoriesUseCase = new GetCategoriesUseCase(categoryRepo);
export const createCategoryUseCase = new CreateCategoryUseCase(categoryRepo);
export const updateCategoryUseCase = new UpdateCategoryUseCase(categoryRepo);
export const deleteCategoryUseCase = new DeleteCategoryUseCase(categoryRepo);

export const getBrandsUseCase = new GetBrandsUseCase(brandRepo);
export const createBrandUseCase = new CreateBrandUseCase(brandRepo);
export const updateBrandUseCase = new UpdateBrandUseCase(brandRepo);
export const deleteBrandUseCase = new DeleteBrandUseCase(brandRepo);
export const createVehicleModelUseCase = new CreateVehicleModelUseCase(brandRepo);
export const deleteVehicleModelUseCase = new DeleteVehicleModelUseCase(brandRepo);

export const getCartUseCase = new GetCartUseCase(cartRepo);
export const addToCartUseCase = new AddToCartUseCase(cartRepo, productRepo);
export const updateCartItemUseCase = new UpdateCartItemUseCase(cartRepo, productRepo);
export const removeFromCartUseCase = new RemoveFromCartUseCase(cartRepo);
export const clearCartUseCase = new ClearCartUseCase(cartRepo);
export const mergeCartUseCase = new MergeCartUseCase(cartRepo, productRepo);

export const createOrderUseCase = new CreateOrderUseCase(orderRepo, cartRepo, productRepo, inventoryRepo, userRepo, emailService);
export const getOrdersByUserUseCase = new GetOrdersByUserUseCase(orderRepo);
export const getOrderByIdUseCase = new GetOrderByIdUseCase(orderRepo);
export const cancelOrderUseCase = new CancelOrderUseCase(orderRepo, inventoryRepo);
export const getAllOrdersUseCase = new GetAllOrdersUseCase(orderRepo);
export const updateOrderStatusUseCase = new UpdateOrderStatusUseCase(orderRepo);
export const exportOrdersCsvUseCase = new ExportOrdersCsvUseCase(orderRepo);

export const createQuoteUseCase = new CreateQuoteUseCase(quoteRepo, productRepo, userRepo);
export const getQuotesByUserUseCase = new GetQuotesByUserUseCase(quoteRepo);
export const getAllQuotesUseCase = new GetAllQuotesUseCase(quoteRepo);
export const respondQuoteUseCase = new RespondQuoteUseCase(quoteRepo, emailService);
export const approveQuoteUseCase = new ApproveQuoteUseCase(quoteRepo, emailService);
export const rejectQuoteUseCase = new RejectQuoteUseCase(quoteRepo, emailService);

export const getInventoryUseCase = new GetInventoryUseCase(inventoryRepo);
export const getInventoryAlertsUseCase = new GetInventoryAlertsUseCase(inventoryRepo);
export const getInventoryMovementsUseCase = new GetInventoryMovementsUseCase(inventoryRepo);
export const adjustStockUseCase = new AdjustStockUseCase(inventoryRepo, productRepo);

export const getActivePromotionsUseCase = new GetActivePromotionsUseCase(promotionRepo);
export const createPromotionUseCase = new CreatePromotionUseCase(promotionRepo, productRepo);
export const updatePromotionUseCase = new UpdatePromotionUseCase(promotionRepo, productRepo);
export const deletePromotionUseCase = new DeletePromotionUseCase(promotionRepo);

export const getDashboardUseCase = new GetDashboardUseCase(orderRepo, inventoryRepo);
export const getSalesReportUseCase = new GetSalesReportUseCase(orderRepo);
export const getTopProductsUseCase = new GetTopProductsUseCase();

export const getUsersUseCase = new GetUsersUseCase(userRepo);
export const getUserByIdUseCase = new GetUserByIdUseCase(userRepo);
export const updateProfileUseCase = new UpdateProfileUseCase(userRepo);
export const changePasswordUseCase = new ChangePasswordUseCase(userRepo, authRepo, cryptoService);
export const createAdminUseCase = new CreateAdminUseCase(userRepo, cryptoService);
export const toggleUserStatusUseCase = new ToggleUserStatusUseCase(userRepo);

// Helper Singletons for Route Handling
export { cloudinaryService, productImageRepo, productRepo, quoteRepo, promotionRepo };
export const appCryptoService = cryptoService;
