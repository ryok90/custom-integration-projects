import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { withZephyr, ModuleFederationOptions } from 'vite-plugin-zephyr';

const mfConfig: ModuleFederationOptions = {
  name: 'aws-vite-host',
  filename: 'remoteEntry.js',
  remotes: {
    'aws_vite_remote': {
      name: 'aws_vite_remote',
      entry: 'http://localhost:5174/remoteEntry.js',
      type: 'module',
    },
    aws_vite_webpack: {
      name: 'aws_vite_webpack',
      entry: 'http://localhost:8080/remoteEntry.js',
      type: 'var',
    },
    aws_vite_rspack: {
      name: 'aws_vite_rspack',
      entry: 'http://localhost:8081/remoteEntry.js',
      type: 'var',
    },
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
};

export default defineConfig({
  // @ts-expect-error type mismatch
  plugins: [react(), withZephyr({ mfConfig })],
  build: {
    target: 'chrome89',
  },
});
