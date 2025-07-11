import webpack from "webpack";

const config = (env) => {
  const production = !env.WEBPACK_WATCH;

  return {
    entry: {
      app: "./index.js",
    },
    resolve: {
      extensions: [".js"],
    },
    plugins: [
      new webpack.DefinePlugin({
        "process.env.NODE_ENV": JSON.stringify(
          production ? "production" : "development"
        ),
      }),
    ],
    optimization: {
      concatenateModules: false,
    },
    output: {
      filename: "bundle.js",
    },
    devtool: "source-map",
  };
};

export default config;
