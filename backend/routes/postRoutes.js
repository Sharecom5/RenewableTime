const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const upload = require('../middleware/upload');

router.get('/', postController.getPosts);
router.get('/:slug', postController.getPostBySlug);
router.post('/', upload.single('image'), postController.createPost);
router.put('/:slug', upload.single('image'), postController.updatePost);
router.delete('/:slug', postController.deletePost);

module.exports = router;
