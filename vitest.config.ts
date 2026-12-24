import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./packages/showcase', import.meta.url)) },
      // Tabs imports the CSS emitted alongside each entry. Source tests run before that build.
      {
        find: /^\.\/Tabs\.(line|box|dot|segmented|bridge)(\.motion)?\.css$/,
        replacement: fileURLToPath(
          new URL(
            './packages/components/react/src/components/Tabs/$1/Tabs.$1$2.scss',
            import.meta.url
          )
        )
      }
    ]
  },
  test: {
    exclude: ['**/dist/**', '**/node_modules/**']
  }
});
