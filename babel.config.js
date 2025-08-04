module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
          '@components': './src/components',
          '@screens': './src/screens',
          '@types': './src/types',
          '@utils': './src/utils',
          '@services': './src/services',
          '@store': './src/store',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};