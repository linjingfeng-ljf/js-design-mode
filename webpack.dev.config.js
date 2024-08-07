const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js",
  output: {
    path: __dirname,
    filename: "./release/bundle.js", // release 会自动创建
  },
  module: {
    rules: [
      {
        test: /\.js?$/,
        exclude: /node_modules/,
        loader: "babel-loader",
        options: {
          presets: ["@babel/preset-env"],
        },
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html", // bundle.js 会自动注入
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, "./release"), // 根目录
    },
    open: true, // 自动打开浏览器
    port: 9000, // 端口
    proxy: [
      // 以下二选一都可以
      {
        context: ["/list"],
        target: "http://127.0.0.1:8880",
      },
      {
        context: ["/demo/api"],
        target: "http://localhost:8880",
      },
    ],
  },
};
