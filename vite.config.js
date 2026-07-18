import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    // Guarantees exactly ONE copy of React/React-DOM/Router is ever bundled,
    // even if a transitive dependency ships its own nested copy.
    // This is the #1 cause of "Invalid hook call" / "Cannot read properties
    // of null (reading 'useContext')" errors in Vite + React projects.
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
  server: {
    port: 3000,
    host: true, // bind 0.0.0.0 — needed when dev server is opened via LAN IP,
                // Docker, or a tunnel (Codespaces/ngrok), otherwise the HMR
                // WebSocket tries to connect to the wrong host and fails.
    strictPort: true,
    hmr: {
      // If you're developing behind a proxy/tunnel where the public port
      // differs from 3000, set VITE_HMR_CLIENT_PORT in your shell/.env.
      clientPort: process.env.VITE_HMR_CLIENT_PORT
        ? Number(process.env.VITE_HMR_CLIENT_PORT)
        : undefined,
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase/app', 'firebase/auth'],
          icons: ['react-icons'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
}));
