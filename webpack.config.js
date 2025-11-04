/**
 * Webpack 配置文件
 * 
 * 用于打包Mini-React项目
 */

const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // 入口文件
  entry: './src/index.js',
  
  // 输出配置
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true // 清理输出目录
  },
  
  // 模块解析配置
  module: {
    rules: [
      {
        // 处理JavaScript文件
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      }
    ]
  },
  
  // 插件配置
  plugins: [
    // 自动生成HTML文件
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'index.html'
    })
  ],
  
  // 开发服务器配置
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist')
    },
    compress: true,
    port: 3000,
    hot: true, // 热模块替换
    open: true // 自动打开浏览器
  },
  
  // 开发工具（用于调试）
  devtool: 'source-map',
  
  // 解析配置
  resolve: {
    extensions: ['.js', '.json']
  }
};

