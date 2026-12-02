import {readFileSync,writeFileSync,mkdirSync,copyFileSync,existsSync} from 'node:fs';
let page=readFileSync('worker/page.html','utf8');
const heroImage=existsSync('worker/hero.webp')?readFileSync('worker/hero.webp').toString('base64'):'';
const handbook=readFileSync('worker/handbook/supporting-autistic-children.pdf').toString('base64');
const pictureCards = Object.fromEntries(['en','es','fr'].map(lang => [
  lang, readFileSync('worker/picture-cards/'+lang+'.pdf').toString('base64'),
]));
const worker=readFileSync('worker/index.js','utf8').replace("import { page } from './page.js';",'const page = '+JSON.stringify(page)+';').replace("import { adminPage } from './admin-page.js';",'const adminPage = '+JSON.stringify(readFileSync('worker/admin.html','utf8'))+';');
mkdirSync('dist/server',{recursive:true});

writeFileSync('dist/server/index.js','const pictureCards = '+JSON.stringify(pictureCards)+';\nconst handbookPdf = '+JSON.stringify(handbook)+';\nconst heroImage = '+JSON.stringify(heroImage)+';\n'+worker);

