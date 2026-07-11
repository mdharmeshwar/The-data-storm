function logger(req, res, next) {
  const time = new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit'
  });

  console.log(`[${req.method}] ${req.originalUrl} - ${time}`);
  next();
}

module.exports = logger;
