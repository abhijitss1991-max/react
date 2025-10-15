
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * This contains the base webpack configuration
 * from where dev and production configuration extends.
 */

const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
var CaseSensitivePathsPlugin = require('case-sensitive-paths-webpack-plugin');

let hints = false;
if (process.env.NODE_ENV === 'production') {
    hints = 'warning';
}

module.exports = {
    entry: ['@babel/polyfill', './src/index.js'],
    output: {
        path: path.join(__dirname, 'public'),
        filename: 'app.bundle.js',
        publicPath: '/'
    },
    devServer: {
        host: '0.0.0.0',
        //host: '10.0.127.245',
        port: 80,
        hot: true,
        compress: true,
        historyApiFallback: true,
        disableHostCheck: true,
        inline: false
    },
    performance: {
        hints: hints
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                loader: [{
                    loader: 'babel-loader'
                }],
                exclude: /node_modules/
            },
            {
                test: /\.(scss)$/,
                use: [{
                    // creates style nodes from JS strings
                    loader: 'style-loader'
                }, {
                    // translates CSS into CommonJS
                    loader: 'css-loader'
                }, {
                    loader: require.resolve('sass-loader'),
                }]
            },
            {
                test: /\.(less)$/,
                use: [{
                    // creates style nodes from JS strings
                    loader: 'style-loader'
                }, {
                    // translates CSS into CommonJS
                    loader: 'css-loader'
                }, {
                    // compiles Less to CSS
                    loader: 'less-loader'
                }]
            },
            {
                test: /\.(css)$/,
                use: [{
                    // creates style nodes from JS strings
                    loader: 'style-loader'
                }, {
                    // translates CSS into CommonJS
                    loader: 'css-loader'
                }]
            },
            {
                test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
                use: [{
                    loader: 'file-loader',
                    options: {
                        name: '[name].[ext]',
                        outputPath: 'fonts/'
                    }
                }]
            },
            {
                test: /\.(pdf|jpg|png|gif|svg|ico)$/,
                use: [
                    {
                        loader: 'url-loader'
                    }
                ]
            }
        ]
    },
    resolve: {
        extensions: ['.js', '.jsx']
    },
    plugins: [
	 new CaseSensitivePathsPlugin(),
        new HtmlWebpackPlugin({
            template: './src/index.html',
            instrumentation_key: "devkey"
        })
    ]
};
