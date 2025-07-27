// Wraps async route handlers to forward any rejected promise to Express error middleware
module.exports = (fun) => (req, res, next) => {
  Promise.resolve(fun(req, res, next)).catch(next);
};
