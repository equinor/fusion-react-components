// This file has been automatically migrated to valid ESM format by Storybook.
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from '@storybook/react-vite';
import { dirname, resolve } from 'node:path';
import remarkGfm from 'remark-gfm';
import { mergeConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const repoRoot = resolve(__dirname, '../..');

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/stories/**/*.stories.@(js|jsx|tsx|ts)'],
  framework: getAbsolutePath('@storybook/react-vite'),
  async viteFinal(config, _options) {
    return mergeConfig(config, {
      resolve: {
        alias: [
          {
            find: '#packages',
            replacement: resolve(repoRoot, 'packages'),
          },
        ],
      },
      optimizeDeps: {
        exclude: ['@equinor/fusion-react-*'],
      },
      plugins: [
        tsconfigPaths({
          root: '../../tsconfig.json',
          ignoreConfigErrors: true,
          parseNative: false,
          loose: true,
        }),
      ],
      esbuild: {
        keepNames: true,
      }
    });
  },

  typescript: {
    check: false,
  },

  addons: [
    {
      name: getAbsolutePath('@storybook/addon-docs'),
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
  ],

  docs: {},
  storySorts: [{ order: ['Docs', 'documentation', '*'] }],
};

export default config;

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath<T extends string>(value: T): T {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`))) as T;
}
