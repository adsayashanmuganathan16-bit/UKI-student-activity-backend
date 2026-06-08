const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// அனைத்து பயனர்களையும் பார்க்க (அட்மின் பயன்பாட்டிற்கு)
router.get('/', userController.getAllUsers);

// ஒரு பயனரை மட்டும் பார்க்க
router.get('/:id', userController.getUserById);

// பயனர் தகவலை மாற்ற (Update)
router.put('/:id', userController.updateUser);

// பயனரை நீக்க (Delete)
router.delete('/:id', userController.deleteUser);

module.exports = router;