const express = require('express');
const router = express.Router();
const adController = require('../controllers/adController');
const upload = require('../middleware/upload');

router.get('/', adController.getAds);
router.post('/', upload.single('image'), adController.createAd);
router.put('/:id', upload.single('image'), adController.updateAd);
router.delete('/:id', adController.deleteAd);

module.exports = router;
