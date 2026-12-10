// Generate/check committed static SVGs with a pinned native CLI; no browser runtime.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {root,parse,validateSvg} from '../validation.mjs';
const config=JSON.parse(fs.readFileSync(new URL('./config.json',import.meta.url),'utf8'));
const bin=process.env.D2_BIN || path.join(os.homedir(),'.cache','system-design-tools','d2',config.version,`d2-v${config.version}`,'bin','d2');
if(!fs.existsSync(bin))throw Error('D2 binary missing: node tools/diagrams/install.mjs, or set D2_BIN to the absolute path of D2 v'+config.version);
if(execFileSync(bin,['--version'],{encoding:'utf8'}).trim()!==`v${config.version}`)throw Error(`D2 version must be v${config.version}`);
const check=process.argv.includes('--check'), requested=process.argv.slice(2).filter(x=>x!=='--check');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]).filter(f=>f.endsWith('.d2'));}
const sources=requested.length?requested.map(f=>path.resolve(f)):walk(path.join(root,'diagrams'));
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'sd-d2-'));
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!k.startsWith('D2_')&&!['SCALE','OMIT_VERSION'].includes(k)));
const styles=new Map();
function themedInput(source,theme){
 if(!styles.has(theme))styles.set(theme,fs.readFileSync(new URL(`./style.${theme}.d2`,import.meta.url),'utf8'));
 const file=path.join(temp,`source.${theme}.d2`);
 fs.writeFileSync(file,`${styles.get(theme)}\n${source}`);
 return file;
}
// D2 0.7.1 has fixed sequence-message spacing. Reflow only its timeline:
// actor shapes, marker geometry, label metrics and horizontal lanes stay native.
function compactTimeline(nodes,edits){
 const [outer,board]=nodes.filter(n=>n.tag==='svg');
 const [x,y,w,h]=board.attrs.viewbox.split(' ').map(Number);
 const paths=nodes.filter(n=>n.tag==='path'&&n.classes.includes('connection'));
 const lives=paths.filter(n=>!n.attrs['marker-end']&&!n.attrs['marker-start']);
 const ends=lives.map(n=>{
  const m=/^M [\d.-]+ ([\d.-]+) L [\d.-]+ ([\d.-]+)$/.exec(n.attrs.d);
  if(!m)throw Error('Unexpected D2 sequence lifeline');
  return [+m[1],+m[2]];
 });
 const start=Math.min(...ends.map(p=>p[0])), end=Math.max(...ends.map(p=>p[1]));
 const margin=8, top=y+config.pad-margin;
 const height=Math.min(h-2*(config.pad-margin),Math.round(w*.72),540);
 const ratio=(top+height-margin-end)/(end-start);
 const at=v=>+(v+Math.max(0,v-start)*ratio).toFixed(3);
 const masks=nodes.filter(n=>n.tag==='rect'&&n.parent?.tag==='mask'&&n.attrs.fill==='black');
 const labels=nodes.filter(n=>n.tag==='text'&&n.parent?.classes.some(c=>['req','res','async','opt','fail'].includes(c)));
 if(!ends.length||end<=start||ratio<=-1||labels.length!==masks.length)throw Error('Unexpected D2 sequence layout');

 function set(n,attrs){edits.set(n,attrs);}
 set(outer,{height,viewBox:`0 0 ${w} ${height}`});
 set(board,{height,viewBox:`${x} ${top} ${w} ${height}`});
 for(const n of nodes){
  if(n.tag==='mask'||(n.tag==='rect'&&(n.parent===board||n.parent?.tag==='mask'&&n.attrs.fill==='white'))){
   set(n,{y:top,height});
  }else if(n.tag==='rect'&&n.parent?.parent?.classes.some(c=>c==='span'||c==='span-focus')){
   const a=+n.attrs.y, b=a+(+n.attrs.height);
   set(n,{y:at(a),height:+(at(b)-at(a)).toFixed(3)});
  }
 }
 for(const n of paths){
  // Only timeline paths use M/L and zero-radius S bends; never touch actor paths.
  if(/[^MLS\d\s.-]/.test(n.attrs.d))throw Error('Unexpected D2 sequence path command');
  const d=n.attrs.d.replace(/([-\d.]+) ([-\d.]+)/g,(_,a,b)=>`${a} ${at(+b)}`);
  set(n,lives.includes(n)?{d,class:'connection stroke-N4'}:{d});
 }
 for(const [i,label] of labels.entries()){
  const mask=masks[i], middle=+mask.attrs.y+(+mask.attrs.height)/2;
  const shift=at(middle)-middle;
  set(label,{y:+(+label.attrs.y+shift).toFixed(3)});
  set(mask,{y:+(+mask.attrs.y+shift).toFixed(3)});
 }
}

function layoutV2(svg,sequence){
 const nodes=parse(svg), edits=new Map();
 if(sequence)compactTimeline(nodes,edits);
 // The native cylinder cap occupies 2/3 of a 72px database's height:
 // it strikes through the name. Preserve the bounds and connection points.
 for(let i=0;i<nodes.length;i++){
  const shape=nodes[i];
  if(!shape.classes.includes('shape')||!shape.parent?.classes.includes('store'))continue;
  const body=nodes[i+1], lip=nodes[i+2];
  if(body?.tag!=='path'||lip?.tag!=='path'||body.parent!==shape||lip.parent!==shape)throw Error('Unexpected D2 database shape');
  const points=[...body.attrs.d.matchAll(/[MC] ([-\d. ]+)/g)].flatMap(m=>m[1].trim().split(/\s+/).map(Number));
  const xs=points.filter((_,i)=>i%2===0), ys=points.filter((_,i)=>i%2===1);
  const left=Math.min(...xs), right=Math.max(...xs), top=Math.min(...ys), bottom=Math.max(...ys);
  const rx=(right-left)/2, ry=(bottom-top)/8, a=top+ry, b=bottom-ry;
  edits.set(body,{d:`M ${left} ${a} A ${rx} ${ry} 0 0 1 ${right} ${a} V ${b} A ${rx} ${ry} 0 0 1 ${left} ${b} Z`});
  edits.set(lip,{d:`M ${left} ${a} A ${rx} ${ry} 0 0 0 ${right} ${a}`});
 }
 let offset=0, parts=[];
 for(const n of nodes){
  const attrs=edits.get(n);
  if(!attrs)continue;
  const tag=svg.slice(n.start,n.innerStart).replace(/\b(class|viewBox|[dy]|height)="[^"]*"/g,(s,k)=>k in attrs?`${k}="${attrs[k]}"`:s);
  parts.push(svg.slice(offset,n.start),tag);offset=n.innerStart;
 }
 parts.push(svg.slice(offset));
 return parts.join('');
}
let outputs=0;
try{
 for(const input of sources){
  const rel=path.relative(path.join(root,'diagrams'),input);
  if(rel.startsWith('..')||path.isAbsolute(rel)||!rel.endsWith('.d2'))throw Error('source must be diagrams/**/*.d2');
  const source=fs.readFileSync(input,'utf8');
  if(/(?:^|\s)@|\.\.\.@|https?:\/\/|\b(?:icon|link|image)\s*:|\bd2-config\s*:|\b(?:layers|scenarios|steps)\s*:/i.test(source))throw Error(`${rel}: static sources must not override build config, load external assets, or define animation boards`);
  const v2=/^# style: v2(?:\r?\n|$)/.test(source);
  if(v2&&/(?:#[\da-f]{6}(?:[\da-f]{2})?\b|linear-gradient|\bclasses\s*:|\bfont-size\b|\bstroke-width\b)/i.test(source))throw Error(`${rel}: v2 colors, classes, font-size and stroke-width belong in the theme stylesheet`);
  const metadata=JSON.parse(fs.readFileSync(input.replace(/\.d2$/,'.json'),'utf8'));
  if(!metadata.title?.trim()||!metadata.description?.trim())throw Error(`${rel}: metadata requires title and description`);
  const stem=rel.replace(/\.d2$/,'');
  for(const [theme,themeId]of Object.entries(config.themes)){
   const name=`${stem}.${theme}.svg`, output=path.join(root,'assets','diagrams',name),generated=path.join(temp,theme+'.svg');
   const compileInput=v2?themedInput(source,theme):input;
   execFileSync(bin,[`--layout=${config.layout}`,`--theme=${themeId}`,'--dark-theme=-1',`--pad=${config.pad}`,`--scale=${config.scale}`,'--bundle=true','--sketch=false','--center=false','--target=','--animate-interval=0',`--salt=${stem.replaceAll('/','-')}-${theme}`,'--timeout=120',compileInput,generated],{env,stdio:'pipe'});
   let svg=fs.readFileSync(generated,'utf8');
   if(v2)svg=layoutV2(svg,/^shape:\s*sequence_diagram\s*$/m.test(source));
   svg=svg.replace(/<svg\b/, '<svg role="img" aria-labelledby="diagram-title diagram-desc"').replace(/(<svg\b[^>]*>)/,`$1<title id="diagram-title">${escape(metadata.title)}</title><desc id="diagram-desc">${escape(metadata.description)}</desc>`);
   const errors=validateSvg(svg,name);if(errors.length)throw Error(errors.join('\n'));
   if(check){if(!fs.existsSync(output)||fs.readFileSync(output,'utf8')!==svg)throw Error(`${name}: stale or missing generated output; run build.mjs`);}
   else{fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,svg);}
   console.log(`${check?'VERIFIED':'GENERATED'} assets/diagrams/${name}`);outputs++;
  }
 }
}finally{fs.rmSync(temp,{recursive:true,force:true});}
console.log(`${outputs} static SVGs; D2 v${config.version}; ${config.layout}; fonts embedded by D2. Inspect rendered layouts separately.`);
