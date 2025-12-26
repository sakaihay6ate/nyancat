const webpack=require('webpack')
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
module.exports = {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map',
  entry: './src/index',
  // entry: {
  //   index: './src/index.js',
  //   mgr:'./src/managers/gameManager.js',
  //   resources: './src/configs/resources.js',
  // },
  output: {
    // filename: 'index.js',
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  // optimization: {
  //   splitChunks: {
  //     cacheGroups: {
  //         default: {
  //             name: 'common',
  //             chunks: 'initial'
  //         }
  //     }
  // },
  // },
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|gif)$/i,
        use: [
          // 配置 loader (第一步)
          {
            loader: 'file-loader',
            options: {
              // 配置 name 屬性 (第二步)
              name: '[name].[ext]',
              //目標文件的路徑
              publicPath: './assets',
              outputPath: './assets'
            },
          },
        ],
      },
      {
        test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: '[name].[ext]',
          publicPath: './sounds',
          outputPath: './sounds'
        }
      },
      {
        test: /\.json$/,
        type: 'javascript/auto',
        loader: 'json-loader'
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',
      filename: 'index.html',
    }),
    new webpack.HotModuleReplacementPlugin(),
  ],
  devServer: {
    // contentBase : './dist', //需要被熱更新的內容ref
    hot: true,
    open: true
  }
};