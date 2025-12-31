const { getDefaultConfig } = require('expo/metro-config');

// Generate a default Metro configuration for this Expo project
const config = getDefaultConfig(__dirname);

// ---------------------------------------------------------------------------
// Temporary workaround for Hermes `_interopRequireDefault is not a function`
// ---------------------------------------------------------------------------
// Newer versions of Metro resolve the "exports" field in package.json files by
// default. When paired with Hermes (React-Native 0.79 / Expo SDK 53) this can
// cause ESM helper functions from `@babel/runtime` to be imported incorrectly
// which crashes the app at start-up with:
//     [runtime not ready]: TypeError: _interopRequireDefault is not a function
// Disabling the new resolver behaviour makes Metro fall back to the classic
// CommonJS resolution strategy and fixes the issue until the tool-chain is
// updated.
config.resolver.unstable_enablePackageExports = false;

// Some libraries (e.g. Firebase, Sentry) still ship `.cjs` files. Add the
// extension so Metro treats them as source files.
if (!config.resolver.sourceExts.includes('cjs')) {
  config.resolver.sourceExts.push('cjs');
}

module.exports = config; 