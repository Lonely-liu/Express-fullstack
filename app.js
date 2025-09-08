const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index');
// const usersRouter = require('./routes/users');
const articlesRouter = require('./routes/admin/articles');
const categoriesRouter = require('./routes/admin/categories');
const settingRouter = require('./routes/admin/settings');
const usersRouter = require('./routes/admin/users');

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
// app.use('/users', usersRouter);
app.use('/admin/articles', articlesRouter);
app.use('/admin/categories', categoriesRouter);
app.use('/admin/settings', settingRouter);
app.use('/admin/users', usersRouter);

module.exports = app;
