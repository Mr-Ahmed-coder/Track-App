const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transactionController');

router.use(auth); // All transaction routes are protected

router.get('/', getTransactions);

router.post(
  '/',
  [
    body('amount', 'Amount is required').isNumeric(),
    body('type', 'Type must be income or expense').isIn(['income', 'expense']),
    body('category', 'Category is required').notEmpty(),
  ],
  createTransaction
);

router.patch('/:id', updateTransaction);

router.delete('/:id', deleteTransaction);

module.exports = router;
