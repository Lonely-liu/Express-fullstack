const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.json({ content: 'this is content' });
  // res.render('index', { title: 'Express' });
});

module.exports = router;
