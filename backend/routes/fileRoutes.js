const express = require('express');
const router = express.Router();
const fileController = require('../controllers/fileController');
const authMiddleware = require('../middlewares/auth');

router.use(authMiddleware);

router.get('/', fileController.getMyFiles);
router.delete('/:id', fileController.deleteFile);
router.put('/:id/rename', fileController.renameFile);

module.exports = router;
