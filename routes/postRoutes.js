const express = require('express');
const router = express.Router();
const { getAllPosts, getRecentPosts, createPost, updatePost, deletePost } = require('../controllers/postController');

router.get('/recent', getRecentPosts);
router.get('/', getAllPosts);
router.post('/', createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

module.exports = router;
