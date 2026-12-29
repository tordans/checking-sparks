/** @type {import('knip').KnipConfig} */
const strict = process.env.KNIP_STRICT === '1'

export default {
  // Entries come from the vite plugin and index.html. public/sw.js is loaded by the browser, not
  // imported.
  entry: ['src/**/*.test.ts'],
  ignoreDependencies: [
    // Tests import `vitest` from Bun itself, so it is not in `package.json`
    'vitest',
    // `bun lint` loads it, see `plugins` in `bunfig.toml`
    'eslint-plugin-compat',
  ],
  ignore: ['public/**'],
  rules: {
    files: 'error',
    dependencies: 'error',
    devDependencies: 'error',
    unlisted: 'error',
    binaries: 'error',
    exports: strict ? 'error' : 'warn',
    types: strict ? 'error' : 'warn',
    enumMembers: strict ? 'error' : 'warn',
    duplicates: 'warn',
  },
}
