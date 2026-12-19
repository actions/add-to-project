module.exports = {
  clearMocks: true,
  moduleFileExtensions: ['js', 'ts'],
  testMatch: ['**/*.test.ts', '**/*.test.js'],
  transformIgnorePatterns: ['/node_modules/(?!@mattbusel/throng-review/)'],
  transform: {
    '^.+\\.mjs$': ['ts-jest', {tsconfig: {allowJs: true}}],
    '^.+\\.ts$': [
      'ts-jest',
      {
        tsconfig: {
          types: ['jest', 'node'],
        },
      },
    ],
  },
  verbose: true,
}
