import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginImport from 'eslint-plugin-import';
import prettier from 'eslint-plugin-prettier';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default tseslint.config(js.configs.recommended, ...tseslint.configs.recommended, {
  files: ['src/**/*.ts'], // ✅ only lint TS source files
  ignores: ['dist', 'node_modules', 'eslint.config.mjs'], // ✅ ignore config itself
  plugins: {
    import: eslintPluginImport,
    prettier,
  },
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      project: [path.join('./tsconfig.json')], // ✅ point to your real tsconfig.json
      tsconfigRootDir: __dirname,
      sourceType: 'module',
    },
  },
  rules: {
    'prettier/prettier': 'warn',
    'import/order': [
      'error',
      {
        groups: [['builtin', 'external'], ['internal'], ['parent', 'sibling', 'index']],
        'newlines-between': 'always',
      },
    ],
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
});
