/** @type {import('tailwindcss').Config} */
module.exports = {
  // WeChat mini-program content paths
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './src/**/*.json',
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/utils/**/*.{js,ts,jsx,tsx}'
  ],
  // Important for mini-programs
  corePlugins: {
    // Disable preflight for mini-program compatibility
    preflight: false,
    // Remove unused features to reduce bundle size
    container: false,
    aspectRatio: false,
    ringWidth: false,
    ringOffsetWidth: false,
    ringOffsetColor: false,
  },
  // Mini-program specific theme customization
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B',
        'primary-light': '#FF8E8E',
        'primary-dark': '#E55555',
        gray: {
          100: '#F5F5F5',
          200: '#E0E0E0',
          300: '#CCCCCC',
          400: '#B3B3B3',
          500: '#999999',
          600: '#808080',
          700: '#666666',
          800: '#4D4D4D',
          900: '#333333',
        }
      },
      fontSize: {
        'xs': ['24rpx', '20rpx'],
        'sm': ['28rpx', '26rpx'],
        'base': ['30rpx', '30rpx'],
        'lg': ['34rpx', '34rpx'],
        'xl': ['36rpx', '36rpx'],
        '2xl': ['40rpx', '40rpx'],
        '3xl': ['44rpx', '44rpx'],
      },
      spacing: {
        'px': '1rpx',
        '0': '0',
        '1': '8rpx',
        '2': '16rpx',
        '3': '24rpx',
        '4': '32rpx',
        '5': '40rpx',
        '6': '48rpx',
        '7': '56rpx',
        '8': '64rpx',
        '10': '80rpx',
        '12': '96rpx',
        '16': '128rpx',
        '20': '160rpx',
        '24': '192rpx',
        '32': '256rpx',
        '40': '320rpx',
        '48': '384rpx',
        '56': '448rpx',
        '64': '512rpx',
      }
    }
  },
  // Ensure proper mini-program compatibility
  plugins: [
    require('@tailwindcss/typography'),
  ]
}
