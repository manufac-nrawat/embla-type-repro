/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable no-undef */

const CopyPlugin = require("copy-webpack-plugin");
const Dotenv = require("dotenv-webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { GenerateSW } = require("workbox-webpack-plugin");
const path = require("path");

module.exports = (env) => {
  let plugins = [
    new CopyPlugin({
      patterns: [
        { from: "./src/favicon.ico" },
        { from: "./src/pwa.webmanifest" },
        { from: "./src/icon-192.png" },
        { from: "./src/icon-512.png" },
      ],
    }),
    new HtmlWebpackPlugin({
      template: path.join(process.cwd(), "./src/index.ejs"),
      scriptLoading: "defer",
    }),
    new Dotenv({
      safe: true,
    }),
  ];

  if (env.production === true) {
    plugins = [
      ...plugins,
      new GenerateSW({
        maximumFileSizeToCacheInBytes: 10e6,
        exclude: [/\.d\.ts$/, /\.d\.ts\.map$/],
        runtimeCaching: [{ urlPattern: () => true, handler: "NetworkFirst" }],
      }),
    ];
  }

  return {
    entry: "./src/index.tsx",
    target: "web",
    mode: env.production === true ? "production" : "development",
    devtool: env.production === true ? undefined : "eval",
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: [
            {
              loader: "ts-loader",
            },
          ],
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: [
            "style-loader",
            {
              loader: "css-loader",
              options: {
                modules: undefined,
                importLoaders: 1,
              },
            },
            "postcss-loader",
          ],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif)$/i,
          type: "javascript/auto",
          use: [
            {
              loader: "responsive-loader",
              options: {
                adapter: require("responsive-loader/sharp"),
                sizes: [300, 450, 600, 900, 1200],
                outputPath: "image-assets",
                esModule: true,
                format: "webp",
              },
            },
          ],
        },
      ],
    },
    resolve: {
      extensions: [".tsx", ".ts", ".js"],
    },
    devServer: {
      hot: true,
      open: true,
      historyApiFallback: true,
    },
    watchOptions: {
      ignored: /node_modules/,
    },
    output: {
      path: path.resolve(__dirname, "dist/bundle"),
      filename: "bundle.js",
      publicPath: "/",
    },
    plugins,
  };
};
