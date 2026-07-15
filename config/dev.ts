import type { UserConfigExport } from "@tarojs/cli";
export default {

  mini: {},
  h5: {
    devServer: {
      port: 10086,
    }
  },
  hot: {}
} satisfies UserConfigExport<'vite'>
