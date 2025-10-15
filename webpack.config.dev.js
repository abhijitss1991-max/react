/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 */
/*
 * This contains the development webpack configuration
 */

const merge = require("webpack-merge");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const BaseConfig = require("./webpack.config.base");
module.exports = merge(BaseConfig, {
  mode: "development",
  devServer: {    
    host: "0.0.0.0",
    port: 80,
    hot: true,
    compress: true,
    disableHostCheck: true,
    inline: false,
    contentBase: "./public",
  },
  devtool: "source-map",
  optimization: {
    splitChunks: {
      chunks: "all"
    }
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      instrumentation_key: "7caa8460-86c7-4747-8d68-146c2b3bca3f"
    })
  ]
});
