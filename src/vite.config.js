// Inside vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // Make sure this is imported

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // THIS TELLS VITE THAT @/ MEANS LOOK IN THE ./src FOLDER
      '@': path.resolve(__dirname, './src'), 
    },
  },
});