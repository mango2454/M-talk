const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

const config = {
  resolver: {
    // sourceExts에 'json'을 추가하여 기존 설정을 유지하고,
    // assetExts에 'node' 확장자를 추가하여 해당 파일을 자원 파일로 취급하게 함으로써
    // 번들러가 .node.js 파일을 코드로 해석하려는 시도를 막습니다.
    assetExts: [...defaultConfig.resolver.assetExts, 'node'],
  },
};

module.exports = mergeConfig(defaultConfig, config);