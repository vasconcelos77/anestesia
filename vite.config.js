import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],base:'./',cacheDir:'.vite-cache',server:{host:'0.0.0.0',port:3000,strictPort:true,allowedHosts:true},preview:{host:'0.0.0.0',port:3000,strictPort:true,allowedHosts:true},build:{target:'es2020',minify:true,cssMinify:true,sourcemap:false,reportCompressedSize:false,modulePreload:{polyfill:false}}});
