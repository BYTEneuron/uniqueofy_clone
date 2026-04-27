const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  getOrders,
  updateOrderStatus,
  getUsers,
  markOrderAsPaid,
  markOrderAsCompleted,
} = require('../controllers/adminController');
const {
  getAdminServices,
  updateServicePrice,
  toggleServiceActivation,
} = require('../controllers/serviceController');
const {
  getAnalyticsSummary,
  getOrderTrends,
  getRevenueBreakdown,
} = require('../controllers/analyticsController');

const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/authorize');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

const adminMutationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: {
    success: false,
    message: 'Too many admin actions. Please slow down.',
    error: 'RATE_LIMIT_EXCEEDED',
  },
});

// ======================================================
// All admin routes require authentication + admin role
// ======================================================
router.use(protect);
router.use(authorize('admin'));

// ======================================================
// Admin Order Management
// ======================================================
router.get('/orders', getOrders);

// Admin updates generic order status (existing logic)
router.put('/orders/:id/status', adminMutationLimiter, validateObjectId, updateOrderStatus);


router.put('/orders/:id/mark-paid', adminMutationLimiter, validateObjectId, markOrderAsPaid);

// Admin marks order as completed (new)
router.put('/orders/:id/complete', adminMutationLimiter, validateObjectId, markOrderAsCompleted);

// ======================================================
// Admin User Management
// ======================================================
router.get('/services', getAdminServices);
router.patch('/services/:id/price', adminMutationLimiter, validateObjectId, updateServicePrice);
router.patch('/services/:id/activate', adminMutationLimiter, validateObjectId, toggleServiceActivation);

router.get('/users', getUsers);

// ======================================================
// Admin Analytics
// ======================================================
router.get('/analytics/summary', getAnalyticsSummary);
router.get('/analytics/order-trends', getOrderTrends);
router.get('/analytics/revenue-breakdown', getRevenueBreakdown);

module.exports = router;
