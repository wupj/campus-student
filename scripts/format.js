#!/usr/bin/env node

const { execSync } = require('child_process')

console.log('🎨 Running prettier...')
try {
  execSync('npx prettier --write "src/**/*.{js,jsx,ts,tsx,json,css,scss,md}"', {
    stdio: 'inherit',
    cwd: process.cwd()
  })
  console.log('✅ Prettier formatting completed!')
} catch (error) {
  console.error('❌ Prettier failed:', error.message)
  process.exit(1)
}

console.log('🔍 Running ESLint...')
try {
  execSync('npx eslint "src/**/*.{js,jsx,ts,tsx}" --fix', {
    stdio: 'inherit',
    cwd: process.cwd()
  })
  console.log('✅ ESLint fixing completed!')
} catch (error) {
  console.error('❌ ESLint failed:', error.message)
  process.exit(1)
}

console.log('🚀 All formatting checks passed!')