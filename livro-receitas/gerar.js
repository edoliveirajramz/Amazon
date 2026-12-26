// Uso: node gerar.js  -> gera os três PDFs nesta pasta.
const {chromium}=require('playwright'); const path=require('path');
const d=require('./dados.js');
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const base=`*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;color:var(--t);line-height:1.38;-webkit-print-color-adjust:exact}
section{break-after:page;overflow:hidden;padding:var(--p);display:flex;flex-direction:column;width:var(--w);height:var(--h)}section:last-child{break-after:auto}
h1{font-family:'Inter Display',Inter;font-weight:700;letter-spacing:-.01em;line-height:1.1}a{color:inherit}ul,ol{list-style:none}`;
function livro(k){ // k: scribe | tablet
 const s=k==='scribe';
 const css=base+`:root{--w:${s?157:162}mm;--h:${s?209.5:259}mm;--p:${s?'9mm':'11mm'};--t:#000;--ac:${s?'#000':'#8a3b1e'};--bg:${s?'#fff':'#fbf1e6'};--ln:${s?'#000':'#d9bfa6'}}
 @page{size:${s?157:162}mm ${s?209.5:259}mm;margin:0} body{font-size:${s?10.6:12}pt}
 h1{font-size:${s?20:24}pt;color:var(--ac);margin-bottom:2mm}h2{font-size:${s?12.5:14.5}pt;color:var(--ac);margin:${s?4:5}mm 0 1.5mm}
 .r{font-size:${s?11.2:13}pt}.r h1{font-size:${s?19:23}pt}
 .top{display:flex;justify-content:space-between;font-size:.86em;margin-bottom:2mm}.meta{font-weight:600;margin-bottom:3mm}
 .box{border:1.4pt solid var(--ac);background:var(--bg);border-radius:2mm;padding:2.5mm 3mm;margin-bottom:4mm}.box b{font-size:1.1em}
 .cols{display:grid;grid-template-columns:${s?'50mm':'54mm'} 1fr;gap:6mm}.ing li{padding:1.1mm 0;border-bottom:.5pt solid var(--ln);font-size:.94em}
 ol{counter-reset:n}ol li{counter-increment:n;padding-left:8mm;position:relative;margin-bottom:${s?2.4:3.6}mm;font-size:1.06em}ol li:before{content:counter(n);position:absolute;left:0;top:-.1em;font-weight:700;font-size:1.25em;color:var(--ac)}
 .pe{margin-top:auto;font-size:.86em}.pe p{margin-top:1mm}.nota{margin-top:3mm!important;border-bottom:.7pt solid #000;height:7mm}
 table{width:100%;border-collapse:collapse}td,th{border-bottom:.7pt solid var(--ln);padding:1.7mm 1.5mm;text-align:left;vertical-align:top}th{color:var(--ac)}td:first-child{font-weight:700}
 .bl{margin-bottom:${s?2.6:4}mm}.bl b{font-size:1.06em}.bl i{font-style:normal;font-size:.88em}.idx a{display:block;padding:1.2mm 0;border-bottom:.5pt solid var(--ln);text-decoration:none;font-weight:600}
 .o li{padding-left:4mm;position:relative;margin-bottom:.6mm}.o li:before{content:'•';position:absolute;left:0}`;
 let h=`<section id="ini"><h1>Semana piloto</h1><p class="meta">Cozinha na segunda de manhã e na quarta à tarde</p>
 <table><tr><th></th><th>Almoço (casal)</th><th>Jantar (casal + criança)</th></tr>${d.cardapio.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>
 <p style="font-size:.86em;margin-top:1.5mm">Entre parênteses, o número de porções. Acompanham arroz, legumes e salada.</p>
 <h2>Ir para</h2><div class="idx">${d.receitas.map(r=>`<a href="#${r.id}">${r.nome}</a>`).join('')}<a href="#acomp">Acompanhamentos e lanches</a><a href="#ordem">Ordem de trabalho</a></div></section>`;
 h+=`<section id="ordem"><h1>Ordem de trabalho</h1>${Object.entries(d.ordem).map(([t,a])=>`<h2>${t}</h2><ul class="o">${li(a)}</ul>`).join('')}
 <h2>Panela de pressão elétrica</h2><ul class="o">${li(['Comida e líquido juntos até 3/5 da cuba. Feijão e grãos, só até a metade.','Creme de leite, requeijão e amido entram depois da pressão, nunca antes.','Se aparecer C1 no visor, falta líquido no fundo: abra em segurança, ponha água e solte o que grudou.'])}</ul><div class="pe"><a href="#ini">Voltar ao início</a></div></section>`;
 for(const r of d.receitas) h+=`<section class="r" id="${r.id}"><div class="top"><span>${r.dia}</span><a href="#ini">Início</a></div><h1>${r.nome}</h1><p class="meta">${r.rende} · ${r.tempo}</p>
 <div class="box">${r.panela?`<b>${r.panela}</b><br>${r.soltar}`:`<b>${r.fogao}</b>`}</div>
 <div class="cols"><ul class="ing">${li(r.ing)}</ul><ol>${li(r.passos)}</ol></div>
 <div class="pe"><p><b>Guardar:</b> ${r.guardar}</p><p>${r.link?`<a href="${r.link}">${r.fonte}</a>`:r.fonte}</p>${s?'<p class="nota">Da próxima vez:</p>':''}</div></section>`;
 h+=`<section id="acomp"><div class="top"><span></span><a href="#ini">Início</a></div><h1>Acompanhamentos</h1>${d.acomp.map(a=>`<div class="bl"><b>${a.nome}</b> <i>· ${a.quando}</i><br>${a.txt}</div>`).join('')}
 <h1 style="margin-top:4mm">Lanches do fim de semana</h1>${d.lanches.map(a=>`<div class="bl"><b>${a.nome}</b><br><i>${a.rende}</i><br>${a.txt}</div>`).join('')}</section>`;
 return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Semana piloto</title><style>${css}</style>${h}`;
}
function lista(){
 const css=base+`:root{--t:#111}@page{size:100mm 205mm;margin:7mm 6mm}body{font-size:13pt}h1{font-size:21pt}h2{font-size:14.5pt;color:#fff;background:#1f5c3f;padding:1.6mm 3mm;border-radius:1.5mm;margin:5mm 0 1mm;break-after:avoid}
 li{display:flex;gap:3mm;padding:2.1mm 0;border-bottom:.6pt solid #ccc;break-inside:avoid}li:before{content:'';flex:none;width:5mm;height:5mm;border:1.3pt solid #1f5c3f;border-radius:1mm}li span{display:block;font-size:.84em;color:#444}`;
 return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Lista de compras</title><style>${css}</style><h1>Lista de compras</h1><p>Semana piloto, 4 pratos e 2 lanches</p>${d.compras.map(([t,a])=>`<h2>${t}</h2><ul>${a.map(([n,q])=>`<li><div><b>${n}</b>${q?`<span>${q}</span>`:''}</div></li>`).join('')}</ul>`).join('')}`;
}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 for(const [n,h] of [['receitas-kindle-scribe',livro('scribe')],['receitas-tablet',livro('tablet')],['lista-de-compras-celular',lista()]]){
  await p.setContent(h);await p.emulateMedia({media:'print'});await p.evaluate(()=>document.fonts.ready);
  const over=await p.evaluate(()=>[...document.querySelectorAll('section')].map(s=>[s.id,s.clientHeight-s.scrollHeight]).filter(x=>x[1]<0));
  await p.pdf({path:path.join(__dirname,n+'.pdf'),preferCSSPageSize:true,printBackground:true});console.log(n,'estouro:',JSON.stringify(over));}
 await b.close()})();
