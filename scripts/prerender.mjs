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
 const body=renderToString(React.createElement(React.StrictMode,null,React.createElement(App)));
 const dest=path.join(root,'dist/index.html');
 const html=fs.readFileSync(dest,'utf8').replace('<div id="root"></div>',`<div id="root">${body}</div>`);
 fs.writeFileSync(dest,html);
 console.log('HTML inicial pré-renderizado. Interações hidratadas com React.');
}finally{await server.close()}
