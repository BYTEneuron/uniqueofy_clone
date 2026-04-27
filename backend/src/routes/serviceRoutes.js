const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { createServiceSchema, updateServiceSchema } = require('../validators/serviceSchemas');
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

router.get('/', getServices);
router.get('/:id', validateObjectId, getServiceById);

router.post(
  '/',
  protect,
  authorize('admin'),
  adminMutationLimiter,
  validate(createServiceSchema),
  createService
);
router.put(
  '/:id',
  protect,
  authorize('admin'),
  adminMutationLimiter,
  validateObjectId,
  validate(updateServiceSchema),
  updateService
);
router.delete('/:id', protect, authorize('admin'), adminMutationLimiter, validateObjectId, deleteService);

module.exports = router;
