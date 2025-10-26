// Import express and controller
const { Router } = require('express');
const controller = require('./controller');

// Create a new router instance
const router = Router();

// Define routes
router.get('/budget', controller.financialDataForDistrict);
router.get('/compare-districts', controller.financialDataForTwoDistricts);
router.get('/compare-along-financial-years',controller.financialDataForTwoYears)

// Export the router so it can be used in your main app
module.exports = router;
