/* Seleksi rentang dan fill handle: tarik pojok sel untuk menyalin rumus seperti Excel. */
(()=>{
const grid=$('grid'),scroll=grid.parentElement;
let end=null,anchor=null,suppress=false,preview=[];
const handle=document.createElement('div');handle.className='fillHandle';handle.title='Tarik untuk menyalin rumus';
const tip=document.createElement('div');tip.className='fillTip';
scroll.append(handle,tip);
const ci=id=>cols.indexOf(id[0]),ri=id=>+id.slice(1);
const cell=id=>grid.querySelector('[data-ref="'+id+'"]');
const refOf=(c,r)=>cols[c]+r;
function box(a,b){return {c0:Math.min(ci(a),ci(b)),c1:Math.max(ci(a),ci(b)),r0:Math.min(ri(a),ri(b)),r1:Math.max(ri(a),ri(b))};}
const editable=id=>id in lesson.answers||String(lesson.base[id]??'')==='';
const isNum=v=>/^-?\d+(\.\d+)?$/.test(String(v).trim());

/* Rencana isi: sel sumber b, sel tujuan tid di luar b. */
function plan(b,tid){
  const tc=ci(tid),tr=ri(tid);
  const dr=tr<b.r0?tr-b.r0:tr>b.r1?tr-b.r1:0,dc=tc<b.c0?tc-b.c0:tc>b.c1?tc-b.c1:0;
  if(!dr&&!dc)return null;
  const vertical=Math.abs(dr)>=Math.abs(dc),out=[];
  let union;
  if(vertical){
    const from=dr>0?b.r1+1:tr,to=dr>0?tr:b.r0-1;
    for(let c=b.c0;c<=b.c1;c++)for(let r=from;r<=to;r++){
      const len=b.r1-b.r0+1,src=b.r0+(((r-b.r0)%len)+len)%len,raw=String(data[refOf(c,src)]??'');
      const series=len>1&&Array.from({length:len},(_,i)=>data[refOf(c,b.r0+i)]).every(isNum);
      const value=series?String(Number(data[refOf(c,b.r0)])+(Number(data[refOf(c,b.r0+1)])-Number(data[refOf(c,b.r0)]))*(r-b.r0)):GridMath.shift(raw,0,r-src);
      out.push({id:refOf(c,r),value});
    }
    union={...b,r0:Math.min(b.r0,tr),r1:Math.max(b.r1,tr)};
  }else{
    const from=dc>0?b.c1+1:tc,to=dc>0?tc:b.c0-1;
    for(let r=b.r0;r<=b.r1;r++)for(let c=from;c<=to;c++){
      const len=b.c1-b.c0+1,src=b.c0+(((c-b.c0)%len)+len)%len,raw=String(data[refOf(src,r)]??'');
      const series=len>1&&Array.from({length:len},(_,i)=>data[refOf(b.c0+i,r)]).every(isNum);
      const value=series?String(Number(data[refOf(b.c0,r)])+(Number(data[refOf(b.c0+1,r)])-Number(data[refOf(b.c0,r)]))*(c-b.c0)):GridMath.shift(raw,c-src,0);
      out.push({id:refOf(c,r),value});
    }
    union={...b,c0:Math.min(b.c0,tc),c1:Math.max(b.c1,tc)};
  }
  return {cells:out,union};
}

function fillSync(){
  if(anchor!==addr){anchor=addr;end=addr;}
  grid.querySelectorAll('.inrange').forEach(t=>t.classList.remove('inrange'));
  const b=box(addr,end||addr),multi=b.c0!==b.c1||b.r0!==b.r1;
  for(let c=b.c0;c<=b.c1;c++)for(let r=b.r0;r<=b.r1;r++)if(multi)cell(refOf(c,r))?.classList.add('inrange');
  const last=cell(refOf(b.c1,b.r1));
  if(!last){handle.hidden=true;return;}
  const r=last.getBoundingClientRect(),s=scroll.getBoundingClientRect();
  handle.hidden=false;
  handle.style.left=(r.right-s.left+scroll.scrollLeft-5)+'px';
  handle.style.top=(r.bottom-s.top+scroll.scrollTop-5)+'px';
}
window.fillSync=fillSync;

function clearPreview(){
  for(const t of preview){t.classList.remove('fillprev','blocked');if(t.dataset.orig!==undefined){t.textContent=t.dataset.orig;delete t.dataset.orig;}}
  preview=[];tip.hidden=true;
}
function showPreview(p,hoverId){
  clearPreview();
  for(const {id,value} of p.cells){
    const t=cell(id);if(!t)continue;
    t.dataset.orig=t.textContent;
    if(editable(id)){t.classList.add('fillprev');t.textContent=value;}else t.classList.add('blocked');
    preview.push(t);
  }
  const hit=p.cells.find(c=>c.id===hoverId)||p.cells[p.cells.length-1];
  if(hit){tip.hidden=false;tip.textContent=hit.id+'  '+(editable(hit.id)?hit.value:'sel soal, dilindungi');}
}

function applyFill(b,tid){
  const p=plan(b,tid);if(!p)return;
  const batch={};for(const {id,value} of p.cells)if(editable(id)&&cell(id))batch[id]=value;
  commit();
  addr=refOf(p.union.c0,p.union.r0);anchor=addr;end=refOf(p.union.c1,p.union.r1);
  change(batch);
  syncSelection();
  status(Object.keys(batch).length?Object.keys(batch).length+' sel terisi. Rumus bergeser mengikuti posisi.':'Sel tujuan dilindungi karena berisi data soal.');
}

/* Tarik pegangan. */
handle.addEventListener('pointerdown',e=>{
  e.preventDefault();e.stopPropagation();commit();
  const b=box(addr,end||addr);let target=null;
  try{handle.setPointerCapture(e.pointerId);}catch{}handle.classList.add('drag');
  const move=ev=>{
    const td=document.elementFromPoint(ev.clientX,ev.clientY)?.closest?.('#grid [data-ref]');
    if(!td)return;target=td.dataset.ref;
    const p=plan(b,target);
    if(p)showPreview(p,target);else clearPreview();
    const s=scroll.getBoundingClientRect();
    tip.style.left=Math.min(ev.clientX-s.left+scroll.scrollLeft+12,scroll.scrollWidth-150)+'px';
    tip.style.top=(ev.clientY-s.top+scroll.scrollTop+14)+'px';
  };
  const up=()=>{
    try{handle.releasePointerCapture(e.pointerId);}catch{}handle.classList.remove("drag");
    handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',up);handle.removeEventListener('pointercancel',cancel);
    clearPreview();if(target)applyFill(b,target);fillSync();
  };
  const cancel=()=>{handle.classList.remove('drag');handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',up);handle.removeEventListener('pointercancel',cancel);clearPreview();};
  handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',cancel);
});
handle.addEventListener('dblclick',()=>{
  /* Klik dua kali: isi ke bawah sampai sel latihan terakhir pada kolom itu. */
  const b=box(addr,end||addr);let last=b.r1;
  while(last<24&&refOf(b.c0,last+1)in lesson.answers)last++;
  if(last>b.r1)applyFill(b,refOf(b.c0,last));
});

/* Seret untuk memilih rentang, Shift+klik untuk memperluas. */
grid.addEventListener('pointerdown',e=>{
  const td=e.target.closest('[data-ref]');
  if(!td||e.button!==0||document.activeElement===$('formula'))return;
  const start=td.dataset.ref;
  if(e.shiftKey){end=start;suppress=true;setTimeout(()=>suppress=false,0);fillSync();e.preventDefault();return;}
  let moved=false;
  const move=ev=>{
    const t=document.elementFromPoint(ev.clientX,ev.clientY)?.closest?.('#grid [data-ref]');
    if(!t||t.dataset.ref===(moved?end:start))return;
    if(!moved){moved=true;select(start,false);}
    end=t.dataset.ref;fillSync();
  };
  const up=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);if(moved){suppress=true;setTimeout(()=>suppress=false,0);grid.focus({preventScroll:true});}};
  document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);
},true);
grid.addEventListener('click',e=>{if(suppress){e.stopImmediatePropagation();e.preventDefault();}},true);

/* Keyboard: Shift+panah memperluas rentang, Ctrl+D / Ctrl+R mengisi rentang. */
grid.addEventListener('keydown',e=>{
  const dirs={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
  if(e.shiftKey&&!e.ctrlKey&&dirs[e.key]){
    e.preventDefault();e.stopImmediatePropagation();
    const cur=end||addr,[dx,dy]=dirs[e.key],id=cols[ci(cur)+dx]+(ri(cur)+dy);
    if(cell(id)){end=id;fillSync();cell(id).scrollIntoView({block:'nearest',inline:'nearest'});}
    return;
  }
  if((e.ctrlKey||e.metaKey)&&['d','r'].includes(e.key.toLowerCase())){
    const b=box(addr,end||addr),down=e.key.toLowerCase()==='d';
    if(down?b.r1>b.r0:b.c1>b.c0){
      e.preventDefault();e.stopImmediatePropagation();
      applyFill(down?{...b,r1:b.r0}:{...b,c1:b.c0},down?refOf(b.c1,b.r1):refOf(b.c1,b.r1));
      end=refOf(b.c1,b.r1);addr=refOf(b.c0,b.r0);anchor=addr;fillSync();
    }
  }
},true);
})();
