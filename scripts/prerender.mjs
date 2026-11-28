import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';
import react from '@vitejs/plugin-react';

const root=path.resolve(import.meta.dirname,'..');
const server=await createServer({root,configFile:false,plugins:[react()],cacheDir:path.join(root,'.vite-cache'),server:{middlewareMode:true},appType:'custom'});
try{
 const {default:App}=await server.ssrLoadModule('/src/App.jsx');
 const body=renderToString(React.createElement(React.StrictMode,null,React.createElement(App)))
  .replace(/<link rel="preload" as="image"[^>]*\/>/g,'');
 const dest=path.join(root,'dist/index.html');
 let html=fs.readFileSync(dest,'utf8')
  .replace(/imagesrcset="assets\//g,'imagesrcset="/assets/')
  .replace(/,\s*assets\//g,', /assets/')
  .replace('<div id="root"></div>',`<div id="root">${body}</div>`);
 const cssLinkRe=/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/;
 const match=html.match(cssLinkRe);
 if(match){
  const cssRel=match[1].replace(/^\.\//,'').replace(/^\//,'');
  const cssPath=path.join(root,'dist',cssRel);
  if(fs.existsSync(cssPath)){
   const css=fs.readFileSync(cssPath,'utf8').replace(/url\(\.\.\/fonts\//g,'url(./fonts/');
   html=html.replace(match[0],`<style>${css}</style>`);
   fs.unlinkSync(cssPath);
  }
 }
 fs.writeFileSync(dest,html);
 console.log('HTML inicial pré-renderizado com CSS inline. Interações hidratadas com React.');
}finally{await server.close()}
