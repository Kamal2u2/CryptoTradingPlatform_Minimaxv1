import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import sourceIdentifierPlugin from 'vite-plugin-source-identifier'

const isProd = process.env.BUILD_MODE === 'prod'

export default defineConfig({
  plugins: [
    react({
      // Optimize JSX runtime
      jsxRuntime: 'automatic',
    }), 
    sourceIdentifierPlugin({
      enabled: !isProd,
      attributePrefix: 'data-matrix',
      includeProps: true,
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Performance optimizations
    target: 'es2020',
    minify: isProd ? 'terser' : false,
    sourcemap: !isProd,
    
    // Enable tree shaking
    cssMinify: isProd,
    
    // Chunking strategy for better caching and performance
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React chunks
          'react-core': ['react', 'react-dom'],
          
          // Chart.js vendor chunk (large, separate caching)
          'chart-vendor': [
            'chart.js', 
            'react-chartjs-2', 
            'chartjs-adapter-date-fns',
            'chartjs-plugin-zoom'
          ],
          
          // UI components chunk
          'ui-vendor': [
            '@radix-ui/react-accordion',
            '@radix-ui/react-dialog', 
            '@radix-ui/react-select',
            '@radix-ui/react-tabs',
            '@radix-ui/react-toast',
            'lucide-react'
          ],
          
          // Utility libraries chunk
          'utils-vendor': [
            'clsx', 
            'tailwind-merge', 
            'date-fns'
          ],
          
          // Trading-specific utilities
          'trading-utils': [
            './src/utils/tradingCalculations',
            './src/utils/tradingEnhancements',
            './src/utils/apiCache',
            './src/utils/professionalSignalMonitoring'
          ],
          
          // Components chunks (lazy loaded)
          'components-dashboard': [
            './src/components/ProfessionalSignalDashboard',
            './src/components/EnhancedSignalDisplay',
            './src/components/StrategyDashboard'
          ],
          'components-charts': [
            './src/components/TradingChart',
            './src/components/IndicatorDashboard'
          ]
        },
        
        // Optimize chunk file names for better caching
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId ? 
            chunkInfo.facadeModuleId.split('/').pop()?.replace('.tsx', '').replace('.ts', '') : 
            chunkInfo.name || 'chunk';
          return `js/${facadeModuleId}-[hash].js`;
        },
        
        // Organize assets by type
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || 'asset';
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/i.test(name)) {
            return `images/[name]-[hash][extname]`;
          }
          if (/\.(css)$/i.test(name)) {
            return `css/[name]-[hash][extname]`;
          }
          if (/\.(woff2?|ttf|eot)$/i.test(name)) {
            return `fonts/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        }
      },
      
      // External dependencies to avoid bundling
      external: isProd ? [] : []
    },
    
    // Increase chunk size warning limit for better performance monitoring
    chunkSizeWarningLimit: 1500,
    
    // Aggressive minification for production
    terserOptions: isProd ? {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: [
          'console.log', 
          'console.info', 
          'console.debug',
          'console.trace'
        ],
        // Remove dead code
        dead_code: true,
        // Remove unused variables
        unused: true,
        // Optimize expression evaluation
        evaluate: true,
        // Compress booleans
        booleans_as_integers: true,
        // Compress object keys
        keep_fargs: false
      },
      mangle: {
        safari10: true
      },
      format: {
        comments: false
      }
    } : undefined
  },
  
  // Development server optimizations
  server: {
    hmr: {
      overlay: false
    },
    fs: {
      allow: ['..']
    }
  },
  
  // Optimize dependencies with better pre-bundling
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react/jsx-runtime',
      'chart.js',
      'react-chartjs-2',
      'chartjs-adapter-date-fns',
      'chartjs-plugin-zoom',
      'lucide-react',
      'clsx',
      'tailwind-merge',
      'date-fns'
    ],
    exclude: [
      // Exclude heavy packages for dynamic loading
    ],
    // Optimize build dependencies
    esbuildOptions: {
      target: 'es2020'
    }
  },
  
  // Performance monitoring
  define: {
    __DEV__: !isProd,
    __PROD__: isProd,
    // Enable performance monitoring in development
    __PERFORMANCE_MONITORING__: isProd
  },
  
  // Build performance analysis
  esbuild: {
    logOverride: { 'this-is-undefined-in-esm': 'silent' }
  }
})

