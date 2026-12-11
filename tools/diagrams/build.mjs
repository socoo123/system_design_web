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
 const margin=10, top=y+config.pad-margin;
 const height=Math.min(h-2*(config.pad-margin),Math.round(w*.72),540);
 const ratio=(top+height-margin-end)/(end-start);
 const at=v=>+(v+Math.max(0,v-start)*ratio).toFixed(3);
 const masks=nodes.filter(n=>n.tag==='rect'&&n.parent?.tag==='mask'&&n.attrs.fill==='black');
 const labels=nodes.filter(n=>n.tag==='text'&&n.parent?.classes.some(c=>['req','res','async','opt','fail'].includes(c)));
 if(!ends.length||end<=start||ratio<=-1||labels.length!==masks.length)throw Error('Unexpected D2 sequence layout');

 function set(n,attrs){edits.set(n,{...(edits.get(n)||{}),...attrs});}
 set(outer,{height,viewBox:`0 0 ${w} ${height}`});
 set(board,{height,viewBox:`${x} ${top} ${w} ${height}`});
 for(const n of nodes){
  if(n.tag==='mask'||(n.tag==='rect'&&(n.parent===board||n.parent?.tag==='mask'&&n.attrs.fill==='white'))){
   set(n,{y:top,height});
  }else if(n.tag==='rect'&&n.parent?.parent?.classes.some(c=>c==='span'||c==='span-focus')){
   const a=+n.attrs.y, b=a+(+n.attrs.height);
   set(n,{y:at(a),height:+(at(b)-at(a)).toFixed(3),rx:'2.5'});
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

const BADGE_THEMES={
 parchment:{
  ghost:'#A8A096',
  store:{band:'#E2EDF4',fg:'#3B6684',iconBg:'#EFF5F9'},
  cache:{band:'#E8F1F7',fg:'#4B7591',iconBg:'#F5F9FC'},
  queue:{band:'#E9E5F5',fg:'#574D8A',iconBg:'#F4F2FA'},
  gate:{band:'#E2EDF4',fg:'#3B6684',iconBg:'#EFF5F9'},
 },
 dracula:{
  ghost:'#807693',
  store:{band:'#1F3B47',fg:'#6ECBD4',iconBg:'#182E38'},
  cache:{band:'#223645',fg:'#82B9CE',iconBg:'#1B2A36'},
  queue:{band:'#3A3220',fg:'#D8BA6A',iconBg:'#2E281B'},
  gate:{band:'#1F3B47',fg:'#6ECBD4',iconBg:'#182E38'},
 },
};
const BADGE_META={
 store:{label:'DB',totalW:29,iconOffset:0,textOffset:13.5,icon:(fg,bg)=>`<g fill="none" stroke="${fg}" stroke-width="1.15"><ellipse cx="5" cy="2.2" rx="4.4" ry="1.7" fill="${bg}"/><path d="M 0.6 2.2 V 8.0 A 4.4 1.7 0 0 0 9.4 8.0 V 2.2"/><path d="M 0.6 5.1 A 4.4 1.7 0 0 0 9.4 5.1"/></g>`},
 cache:{label:'CACHE',totalW:48,iconOffset:0,textOffset:14,icon:(fg)=>`<g fill="none" stroke="${fg}" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"><path d="M 5 0.8 L 9.5 3.3 L 5 5.8 L 0.5 3.3 Z"/><path d="M 0.5 5.9 L 5 8.4 L 9.5 5.9"/></g>`},
 queue:{label:'QUEUE',totalW:50,iconOffset:0,textOffset:15,icon:(fg)=>`<g fill="none" stroke="${fg}" stroke-width="1.15" stroke-linecap="round"><rect x="0.5" y="1" width="10.5" height="7.4" rx="1.5"/><line x1="4" y1="1.3" x2="4" y2="8.1"/><line x1="7.5" y1="1.3" x2="7.5" y2="8.1"/></g>`},
 gate:{label:'CHECK',totalW:47,iconOffset:0,textOffset:13,icon:(fg)=>`<g fill="none" stroke="${fg}" stroke-width="1.15" stroke-linejoin="round"><path d="M 4.5 0.7 L 8.3 4.5 L 4.5 8.3 L 0.7 4.5 Z"/></g>`},
};

function cardBadgeSvg(role,rect,isGhost,theme,strokeW){
 const pal=BADGE_THEMES[theme], spec=pal[role], meta=BADGE_META[role];
 const x=+rect.attrs.x, y=+rect.attrs.y, w=+rect.attrs.width, r=+(rect.attrs.rx||8);
 const inset=strokeW>=2?1.05:0.55, bh=17, ir=Math.max(1,r-inset);
 const fg=isGhost?pal.ghost:spec.fg, bg=isGhost?'none':spec.iconBg;
 const cx=x+w/2, left=+(cx-meta.totalW/2).toFixed(2), iy=+(y+4).toFixed(2), ty=+(y+12.1).toFixed(2);
 const band=isGhost?'':`<path d="M ${(x+r).toFixed(2)} ${(y+inset).toFixed(2)} H ${(x+w-r).toFixed(2)} A ${ir.toFixed(2)} ${ir.toFixed(2)} 0 0 1 ${(x+w-inset).toFixed(2)} ${(y+r).toFixed(2)} V ${(y+bh).toFixed(2)} H ${(x+inset).toFixed(2)} V ${(y+r).toFixed(2)} A ${ir.toFixed(2)} ${ir.toFixed(2)} 0 0 1 ${(x+r).toFixed(2)} ${(y+inset).toFixed(2)} Z" fill="${spec.band}"/>`;
 const dash=isGhost?' stroke-dasharray="3 3"':'';
 const line=`<line x1="${(x+inset).toFixed(2)}" y1="${(y+bh).toFixed(2)}" x2="${(x+w-inset).toFixed(2)}" y2="${(y+bh).toFixed(2)}" stroke="${fg}" stroke-opacity="${isGhost?'0.28':'0.22'}" stroke-width="1"${dash}/>`;
 const icon=`<g transform="translate(${(left+meta.iconOffset).toFixed(2)}, ${iy})">${meta.icon(fg,bg)}</g>`;
 const text=`<text x="${(left+meta.textOffset).toFixed(2)}" y="${ty}" fill="${fg}" style="font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;font-size:9px;font-weight:700;letter-spacing:0.08em;text-anchor:start">${meta.label}</text>`;
 return band+line+icon+text;
}

function layoutV2(svg,sequence,theme){
 const nodes=parse(svg), edits=new Map(), inserts=new Map();
 if(sequence)compactTimeline(nodes,edits);
 const [,board]=nodes.filter(n=>n.tag==='svg');
 const firstShapeGroup=nodes.find(n=>n.tag==='g'&&n.parent===board);
 const shadowDef=theme==='parchment'&&firstShapeGroup?'<defs><filter id="dg-shadow" x="-15%" y="-15%" width="130%" height="145%"><feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-color="#28221D" flood-opacity="0.075"/></filter></defs>':'';
 for(let i=0;i<nodes.length;i++){
  const g=nodes[i];
  if(g.tag!=='g'||!g.classes.includes('node'))continue;
  const shape=nodes[i+1];
  if(!shape||!shape.classes.includes('shape')||shape.parent!==g)continue;
  const rect=nodes[i+2];
  if(!rect||rect.tag!=='rect'||rect.parent!==shape)continue;
  const isGhost=g.classes.includes('ghost'), isFlat=isGhost||g.classes.includes('candidate')||g.classes.includes('deny');
  if(theme==='parchment'&&!isFlat){
   edits.set(shape,{...(edits.get(shape)||{}),filter:'url(#dg-shadow)'});
  }
  const role=['store','cache','queue','gate'].find(r=>g.classes.includes(r));
  if(role){
   const swMatch=/stroke-width:\s*([\d.]+)/.exec(rect.attrs.style||'');
   const sw=swMatch?+swMatch[1]:1;
   inserts.set(shape.innerEnd,cardBadgeSvg(role,rect,isGhost,theme,sw));
   const textNode=nodes.find(n=>n.tag==='text'&&n.parent===g);
   if(textNode){
    const shifted=+(+textNode.attrs.y+7).toFixed(3);
    edits.set(textNode,{...(edits.get(textNode)||{}),y:shifted});
   }
  }
 }
 // Collect atomic replacements by source offset (tag attribute edits + inner insertions).
 const ops=[];
 if(shadowDef&&firstShapeGroup)ops.push({start:firstShapeGroup.start,end:firstShapeGroup.start,text:shadowDef});
 for(const n of nodes){
  const attrs=edits.get(n);
  if(!attrs)continue;
  let tag=svg.slice(n.start,n.innerStart);
  const replaced=new Set();
  tag=tag.replace(/\b(class|viewBox|filter|rx|[dy]|height)="[^"]*"/g,(s,k)=>{
   if(k in attrs){replaced.add(k);return `${k}="${attrs[k]}"`;}
   return s;
  });
  const extra=Object.entries(attrs).filter(([k])=>!replaced.has(k)).map(([k,v])=>` ${k}="${v}"`).join('');
  if(extra)tag=tag.replace(/\s*(\/?>)$/,`${extra}$1`);
  ops.push({start:n.start,end:n.innerStart,text:tag});
 }
 for(const [pos,text] of inserts.entries())ops.push({start:pos,end:pos,text});
 ops.sort((a,b)=>a.start-b.start||a.end-b.end);
 let offset=0, parts=[];
 for(const op of ops){
  parts.push(svg.slice(offset,op.start),op.text);
  offset=op.end;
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
   if(v2)svg=layoutV2(svg,/^shape:\s*sequence_diagram\s*$/m.test(source),theme);
   svg=svg.replace(/<svg\b/, '<svg role="img" aria-labelledby="diagram-title diagram-desc"').replace(/(<svg\b[^>]*>)/,`$1<title id="diagram-title">${escape(metadata.title)}</title><desc id="diagram-desc">${escape(metadata.description)}</desc>`);
   const errors=validateSvg(svg,name);if(errors.length)throw Error(errors.join('\n'));
   if(check){if(!fs.existsSync(output)||fs.readFileSync(output,'utf8')!==svg)throw Error(`${name}: stale or missing generated output; run build.mjs`);}
   else{fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,svg);}
   console.log(`${check?'VERIFIED':'GENERATED'} assets/diagrams/${name}`);outputs++;
  }
 }
}finally{fs.rmSync(temp,{recursive:true,force:true});}
console.log(`${outputs} static SVGs; D2 v${config.version}; ${config.layout}; fonts embedded by D2. Inspect rendered layouts separately.`);
