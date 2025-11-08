#!/usr/bin/env node

/**
 * Bundle Analysis Script
 * Analyzes the build output to monitor bundle sizes and performance metrics
 */

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const distPath = './dist';
const assetsPath = join(distPath, 'assets');
const jsPath = join(assetsPath, 'js');

console.log('🔍 Analyzing Bundle Performance...\n');

try {
  // Check if dist directory exists
  if (!existsSync(distPath)) {
    console.log('❌ No dist directory found. Run `npm run build` first.');
    process.exit(1);
  }

  // Read the index.html to get asset references
  const indexHtml = readFileSync(join(distPath, 'index.html'), 'utf-8');
  
  // Extract CSS and JS files from HTML
  const cssFiles = indexHtml.match(/href="([^"]*\.css)"/g) || [];
  const jsFiles = indexHtml.match(/src="([^"]*\.js)"/g) || [];
  
  let totalSize = 0;
  let largestFiles = [];
  
  console.log('📊 Bundle Analysis Results:\n');
  
  // Analyze CSS files
  if (cssFiles.length > 0) {
    console.log('🎨 CSS Files:');
    cssFiles.forEach(cssFile => {
      const fileName = cssFile.match(/href="([^"]*)"/)[1];
      const filePath = join(distPath, fileName);
      if (existsSync(filePath)) {
        const stats = readFileSync(filePath);
        const sizeKB = (stats.length / 1024).toFixed(2);
        totalSize += stats.length;
        largestFiles.push({ name: fileName, size: stats.length, type: 'css' });
        console.log(`  ${fileName}: ${sizeKB} KB`);
      }
    });
    console.log();
  }
  
  // Analyze JS files
  if (jsFiles.length > 0) {
    console.log('📦 JavaScript Files:');
    jsFiles.forEach(jsFile => {
      const fileName = jsFile.match(/src="([^"]*)"/)[1];
      const filePath = join(distPath, fileName);
      if (existsSync(filePath)) {
        const stats = readFileSync(filePath);
        const sizeKB = (stats.length / 1024).toFixed(2);
        totalSize += stats.length;
        largestFiles.push({ name: fileName, size: stats.length, type: 'js' });
        console.log(`  ${fileName}: ${sizeKB} KB`);
      }
    });
    console.log();
  }
  
  // Sort files by size
  largestFiles.sort((a, b) => b.size - a.size);
  
  console.log('📈 Performance Summary:');
  console.log(`  Total Bundle Size: ${(totalSize / 1024).toFixed(2)} KB`);
  console.log(`  Number of Chunks: ${jsFiles.length + cssFiles.length}`);
  console.log();
  
  if (largestFiles.length > 0) {
    console.log('🔝 Largest Files:');
    largestFiles.slice(0, 5).forEach((file, index) => {
      const sizeKB = (file.size / 1024).toFixed(2);
      const percentage = ((file.size / totalSize) * 100).toFixed(1);
      console.log(`  ${index + 1}. ${file.name}: ${sizeKB} KB (${percentage}%)`);
    });
    console.log();
  }
  
  // Performance recommendations
  console.log('💡 Performance Recommendations:');
  
  const totalKB = totalSize / 1024;
  if (totalKB > 1000) {
    console.log('  ⚠️  Bundle size is quite large (>1MB). Consider:');
    console.log('     - Lazy loading for non-critical components');
    console.log('     - Code splitting for vendor libraries');
    console.log('     - Tree shaking for unused code');
  } else if (totalKB > 500) {
    console.log('  📊 Bundle size is moderate (>500KB). Consider:');
    console.log('     - Reviewing imported dependencies');
    console.log('     - Optimizing chart.js usage');
  } else {
    console.log('  ✅ Bundle size is good (<500KB)');
  }
  
  if (jsFiles.length > 10) {
    console.log('  🔀 Many JS chunks detected. Consider:');
    console.log('     - Consolidating small chunks');
    console.log('     - Reviewing manual chunks configuration');
  }
  
  console.log('\n🏁 Bundle analysis complete!\n');
  
} catch (error) {
  console.error('❌ Error analyzing bundle:', error.message);
  process.exit(1);
}
