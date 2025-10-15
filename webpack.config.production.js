
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * This contains the production webpack configuration
 */

const merge = require('webpack-merge');
const BaseConfig = require('./webpack.config.base');
module.exports = merge(BaseConfig, {
    mode: 'production'
});
