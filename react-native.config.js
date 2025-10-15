module.exports = {
  dependency: {
    platforms: {
      android: {
        sourceDir: '../android',
        packageImportPath: 'import im.shimo.react.prompt.RNPromptPackage;',
      },
      ios: {
        podspecPath: '../react-native-prompt-android.podspec',
      },
    },
  },
};