const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.watchFolders = [path.resolve(__dirname, '../../packages/shared')];
config.resolver.extraNodeModules = {
  '@clear-energy/shared': path.resolve(__dirname, '../../packages/shared/src'),
};

module.exports = config;
