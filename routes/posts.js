const express = require('express');

function postsRouter() {
  const router = express.Router();
  const blogPosts = [];
  let nextPostId = 1;

  const parsePostId = (value) => {
    const id = Number(value);
    return Number.isInteger(id) ? id : null;
  };

  router.get('/', (req, res) => {
    res.status(200).json(blogPosts);
  });

  router.get('/:id', (req, res) => {
    const postId = parsePostId(req.params.id);

    if (postId === null) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const post = blogPosts.find((item) => item.id === postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json(post);
  });

  router.post('/', (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const newPost = {
      id: nextPostId,
      title,
      content
    };

    nextPostId += 1;
    blogPosts.push(newPost);

    res.status(201).json(newPost);
  });

  router.put('/:id', (req, res) => {
    const postId = parsePostId(req.params.id);

    if (postId === null) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const post = blogPosts.find((item) => item.id === postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const { title, content } = req.body;

    if (title !== undefined) {
      post.title = title;
    }

    if (content !== undefined) {
      post.content = content;
    }

    res.status(200).json(post);
  });

  router.delete('/:id', (req, res) => {
    const postId = parsePostId(req.params.id);

    if (postId === null) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const index = blogPosts.findIndex((item) => item.id === postId);

    if (index === -1) {
      return res.status(404).json({ message: 'Post not found' });
    }

    blogPosts.splice(index, 1);

    if (blogPosts.length === 0) {
      nextPostId = 1;
    }

    res.status(200).json({ message: 'Post deleted' });
  });

  return router;
}

module.exports = postsRouter;
