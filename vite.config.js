export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        light: resolve(__dirname, 'light/index.html'),
      },
    },
  },
});
