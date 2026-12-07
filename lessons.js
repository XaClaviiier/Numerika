const lessons = (() => {
  const list=[];
  function add(id,title,group,week,task,concept,headers,rows,answers,plot,source){
    const base={};[headers,...rows].forEach((row,i)=>row.forEach((v,j)=>{if(v!==null && v!=='')base[GridMath.cols[j]+(i+1)]=v;}));
    list.push({id,title,group,week,task,concept,base,answers,plot,source,rows:Math.max(rows.length+1,...Object.keys(answers).map(r=>+r.slice(1)))});
  }
  const inter='Interpolasi', integ='Integral numerik', deriv='Turunan numerik',sys='Sistem nonlinier';
  function gregory(back,tes){
    const target=tes?tes.target:121,a={},rows=tes?[...tes.points,[],['Target x',target],['h'],['s'],['f('+target+')']]:[[90,30],[100,41],[110,49],[120,55],[130,68],[],['Target x',121],['h'],['s'],['f(121)']];
    for(let j=2;j<=5;j++)for(let i=2;i<=6;i++){
      if(back?i<j+1:i>7-j)continue;
      const p=GridMath.cols[j-1];a[GridMath.cols[j]+i]=back?'='+p+i+'-'+p+(i-1):'='+p+(i+1)+'-'+p+i;
    }
    const r=back?6:2,sign=back?'+':'-';
    a.B9='=A3-A2';a.B10='=(B8-A'+r+')/B9';
    a.B11='=B'+r+'+B10*C'+r+'+B10*(B10'+sign+'1)*D'+r+'/2+B10*(B10'+sign+'1)*(B10'+sign+'2)*E'+r+'/6+B10*(B10'+sign+'1)*(B10'+sign+'2)*(B10'+sign+'3)*F'+r+'/24';
    add(tes?'greg-'+tes.tag+'-'+(back?'mundur':'maju'):'greg-'+(back?'back':'forward'),(tes?tes.label:'')+'Newton–Gregory '+(back?'mundur':'maju'),inter,9,tes?'Perkirakan '+tes.what+' dari lima titik di tabel dengan Newton–Gregory '+(back?'mundur':'maju')+'. Lengkapi tabel beda, lalu isi h, s, dan hasil interpolasi.':'Taksir f(121) dari lima titik. Susun tabel beda sampai orde empat, lalu hitung h, s, dan nilai interpolasi.',
      'Jarak x seragam. Kurangkan dua nilai bertetangga, lalu ulangi pada kolom berikutnya. '+(back?'Mulai polinom dari baris terakhir. Gunakan s=(x−xₙ)/h dengan faktor s, s+1, s+2.':'Mulai polinom dari baris pertama. Gunakan s=(x−x₀)/h dengan faktor s, s−1, s−2.'),['x','f(x)','Beda 1','Beda 2','Beda 3','Beda 4'],rows,a,{x:'A',y:'B',from:2,to:6,kind:'inter',target:'B8',result:'B11'},tes?tes.source:'Week 9 · Kuis interpolasi');
  }
  gregory(true);gregory(false);
  const tes6=[[-1,-0.63212],[-0.75,-0.27763],[-0.5,0.10653],[-0.25,0.5288],[0,1]];
  const cfg6={points:tes6,target:-0.8,tag:'tes6',label:'Tes 6 · ',what:'y(-0.8)',source:'Week 9 · Tes 6 no. 1'};
  gregory(false,cfg6);gregory(true,cfg6);
  const cfg9={points:[[80,25],[90,30],[100,42],[110,50],[120,68]],target:85,tag:'ppt9',label:'Slide W9 · ',what:'jumlah produk S (ratusan) pada harga P=85 (ribu rupiah)',source:'Week 9 · Contoh harga dan jumlah produk di slide'};
  gregory(false,cfg9);gregory(true,cfg9);
  function lagN(c){
    const n=c.points.length,refs=Array.from({length:n},(_,i)=>i+2),T='$B$'+(n+2+1),ans={};
    for(const i of refs){
      const others=refs.filter(m=>m!==i);
      ans['C'+i]='='+others.map(j=>'('+T+'-A'+j+')').join('*')+'/('+others.map(j=>'(A'+i+'-A'+j+')').join('*')+')';
      ans['D'+i]='=B'+i+'*C'+i;
    }ans['B'+(n+4)]='=SUM(D2:D'+(n+1)+')';
    add(c.id,c.title,inter,10,c.task,c.concept,c.headers||['x','f(x)','Lᵢ','Kontribusi'],[...c.points,[],['Target x',c.target],[c.result]],ans,{x:'A',y:'B',from:2,to:n+1,kind:'inter',target:'B'+(n+3),result:'B'+(n+4)},c.source);
    const l=list[list.length-1];l.studyLike='lag';l.studyRefs='C2 D2 D'+(n+1)+' B'+(n+4);
  }
  lagN({id:'lag-tes6',title:'Tes 6 · Lagrange lima titik',points:tes6,target:-0.8,result:'f(-0.8)',task:'Hitung pendekatan f(-0.8) dengan metode Lagrange. Isi bobot Lᵢ tiap titik, kalikan dengan f(xᵢ), lalu jumlahkan.',concept:'Lima titik memakai polinom derajat empat. Setiap Lᵢ adalah hasil kali empat faktor (x−xⱼ)/(xᵢ−xⱼ). Kunci target dengan $B$8 agar tetap saat disalin ke bawah. Ingat bahwa seluruh Lᵢ berjumlah satu.',source:'Week 10 · Tes 6 no. 2'});
  const vel=[[10,227.04],[15,362.78],[20,517.35],[22.5,602.97],[30,901.67]];
  for(const [deg,pts] of [[1,vel.slice(1,3)],[2,vel.slice(0,3)],[3,vel.slice(0,4)]])
    lagN({id:'lag-ppt10-d'+deg,title:'Slide W10 · Kecepatan roket, derajat '+deg,points:pts,target:16,result:'v(16)',headers:['t (s)','v (m/s)','Lᵢ','Kontribusi'],
      task:'Taksir kecepatan roket pada t=16 detik dengan Lagrange derajat '+deg+', memakai '+(deg+1)+' titik pada tabel.',
      concept:'Derajat '+deg+' memakai '+(deg+1)+' titik dan menghasilkan '+(deg+1)+' bobot Lᵢ yang berjumlah satu. Menambah derajat berarti menambah satu titik data, sehingga taksiran menjadi lebih halus. Bandingkan hasil antarderajat untuk melihat apakah taksiran mulai stabil.',source:'Week 10 · Contoh kecepatan terhadap waktu di slide'});

  function lagrange(d){
    const ans={};
    for(let i=2;i<=4;i++){
      const [j,k]=[2,3,4].filter(n=>n!==i);
      const den='((A'+i+'-A'+j+')*(A'+i+'-A'+k+'))';
      ans['C'+i]=d?'=(2*$B$6-A'+j+'-A'+k+')/'+den:'=($B$6-A'+j+')*($B$6-A'+k+')/'+den;
      ans['D'+i]='=B'+i+'*C'+i;
    }ans.B7='=SUM(D2:D4)';
    add(d?'lag-d':'lag',d?'Turunan Lagrange':'Lagrange',d?deriv:inter,d?11:10,d?'Hitung turunan pertama pada x=3. Susun turunan ketiga basis Lagrange, lalu jumlahkan kontribusinya.':'Taksir f(3) dari titik (1,2), (2,5), dan (4,11). Isi bobot tiap titik dan jumlahkan kontribusinya.',
      d?'Untuk tiga titik, turunan pembilang (x−xⱼ)(x−xₖ) ialah 2x−xⱼ−xₖ. Penyebutnya konstan. Jumlahkan yᵢL′ᵢ.':'Setiap Lᵢ adalah hasil kali (x−xⱼ)/(xᵢ−xⱼ) untuk semua j selain i. Ketiga bobot berjumlah satu. Kunci sel target memakai $B$6.',
      ['x','f(x)',d?'L′ᵢ':'Lᵢ','Kontribusi'],[[1,2],[2,5],[4,11],[],['Target x',3],[d?'Turunan':'f(3)']],ans,{x:'A',y:'B',from:2,to:4,kind:d?'deriv':'inter',target:'B6',result:'B7'},'Week '+(d?'11':'10')+' · Latihan basis Lagrange');
  }lagrange(false);lagrange(true);
  for(const back of [false,true]){
    const n=back?5:2,sg=back?'+':'-',a={},data=[[-2,2.6],[3,1.3],[8,4],[13,5.9],[],['Target x',back?12:-1],['h'],['s'],['Turunan']];
    for(let j=2;j<=4;j++)for(let i=2;i<=5;i++){if(back?i<j+1:i>6-j)continue;const p=GridMath.cols[j-1];a[GridMath.cols[j]+i]=back?'='+p+i+'-'+p+(i-1):'='+p+(i+1)+'-'+p+i;}
    a.B8='=A3-A2';a.B9='=(B7-A'+n+')/B8';a.B10='=(C'+n+'+(2*B9'+sg+'1)*D'+n+'/2+(3*B9^2'+sg+'6*B9+2)*E'+n+'/6)/B8';
    add('der-'+n,'Turunan Gregory '+(back?'mundur':'maju'),deriv,11,'Hitung turunan pertama pada x='+(back?'12':'−1')+' dengan Gregory orde tiga. Lengkapi tabel beda, h, s, dan turunan.','Turunkan polinom Gregory terhadap s. Karena s=(x−x acuan)/h, kalikan hasil turunan terhadap s dengan 1/h.',['x','f(x)','Beda 1','Beda 2','Beda 3'],data,a,{x:'A',y:'B',from:2,to:5,kind:'deriv',target:'B7',result:'B10'},'Week 11 · Data contoh turunan');
  }
  for(const method of ['Trapesium','Simpson 1/3','Simpson 3/8']){
    const trap=method==='Trapesium',third=method==='Simpson 1/3';
    const weights=trap?[1,2,2,2,2,2,1]:third?[1,4,2,4,2,4,1]:[1,3,3,2,3,3,1];
    const rows=weights.map((w,i)=>[1+i*.5,null,w]);rows.push([],['h'],['Integral'],['I eksak',37.13037],['Galat %']);
    const a={};for(let i=2;i<=8;i++){a['B'+i]='=A'+i+'^2*LN(2*A'+i+')';a['D'+i]='=B'+i+'*C'+i;}
    a.B10='=A3-A2';a.B11='='+ (trap?'B10/2':third?'B10/3':'3*B10/8')+'*SUM(D2:D8)';a.B13='=ABS((B12-B11)/B12)*100';
    add(trap?'trap':third?'s13':'s38',method,integ,'13–14','Aproksimasi integral x² ln(2x) pada [1,4] dengan enam segmen. Hitung nilai fungsi, kontribusi berbobot, integral, dan galat relatif (%).',
      (trap?'Hubungkan tiap dua titik dengan garis dan jumlahkan luas trapesium. Faktor akhirnya h/2.':third?'Pasangkan dua segmen untuk interpolasi kuadratik. Jumlah segmen harus genap. Faktor akhirnya h/3.':'Kelompokkan tiga segmen untuk interpolasi kubik. Jumlah segmen harus kelipatan tiga. Faktor akhirnya 3h/8.')+' Jika h berubah, pisahkan bagian yang seragam sebelum menjumlahkan.', ['x','f(x)','Bobot','Bobot × f'],rows,a,{x:'A',y:'B',from:2,to:8,kind:'area'},'Week 13–14 · Tes 7 no. 1 (kuis integral komposit)');
  }
  for(const newton of [false,true]){
    const rows=[[0,2,.25]],a={};
    for(let i=3;i<=12;i++){const p=i-1;rows.push([i-2]);
      if(newton){
        a['D'+p]='=B'+p+'^2-8*B'+p+'-C'+p+'+0.5';a['E'+p]='=B'+p+'^2+2*C'+p+'^2-6*C'+p+'-4';
        a['F'+p]='=(2*B'+p+'-8)*(4*C'+p+'-6)+2*B'+p;
        a['B'+i]='=B'+p+'-((4*C'+p+'-6)*D'+p+'+E'+p+')/F'+p;
        a['C'+i]='=C'+p+'-((2*B'+p+'-8)*E'+p+'-2*B'+p+'*D'+p+')/F'+p;
      }else{a['B'+i]='=(B'+p+'^2-C'+p+'+0.5)/8';a['C'+i]='=(B'+p+'^2+2*C'+p+'^2-4)/6';}
    }
    add(newton?'newton':'fixed',newton?'Newton & Jacobian':'Iterasi satu titik',sys,8,'Selesaikan x²−8x−y=−0.5 dan x²+2y²−6y=4 dari (2,0.25). Isi tabel hingga iterasi ke-10.',
      newton?'Susun F₁ dan F₂ dengan ruas kanan nol. Jacobian memiliki baris (2x−8,−1) dan (2x,4y−6). Gunakan x baru = x lama − J⁻¹F. Periksa determinan sebelum membagi.':'Susun x baru=(x²−y+0.5)/8 dan y baru=(x²+2y²−4)/6. Hitung keduanya dari baris lama. Syarat cukup kontraksi ialah jumlah nilai absolut turunan parsial setiap baris g kurang dari satu pada daerah iterasi yang dipetakan ke dirinya.',newton?['k','x','y','F₁','F₂','det J']:['k','x','y'],rows,a,{x:'A',y:'B',y2:'C',from:2,to:12,kind:'iter'},'Week 8 · Sistem persamaan nonlinier');
  }
  for(const mode of ['Biseksi','Regula falsi','Secant','Newton–Raphson','Titik tetap']){
    const bracket=['Biseksi','Regula falsi'].includes(mode),sec=mode==='Secant';
    const f=x=>'('+x+'^2-2)', a={},rows=[[0,1,...(bracket||sec?[2]:[])]];
    for(let i=2;i<=8;i++){const p=i-1;if(i>2){rows.push([i-2]);if(bracket){a['B'+i]='=IF('+f('B'+p)+'*'+f('D'+p)+'<=0,B'+p+',D'+p+')';a['C'+i]='=IF('+f('B'+p)+'*'+f('D'+p)+'<=0,D'+p+',C'+p+')';}else if(sec){a['B'+i]='=C'+p;a['C'+i]='=D'+p;}else a['B'+i]='=C'+p;}
      const b='B'+i,c='C'+i;
      if(bracket||sec)a['D'+i]=mode==='Biseksi'?'=('+b+'+'+c+')/2':'='+c+'-'+f(c)+'*('+c+'-'+b+')/('+f(c)+'-'+f(b)+')';
      else a[c]=mode==='Titik tetap'?'=('+b+'+2/'+b+')/2':'='+b+'-'+f(b)+'/(2*'+b+')';
    }
    add(mode,mode,'Akar persamaan',mode==='Biseksi'?2:['Regula falsi','Secant'].includes(mode)?3:4,'Dekati akar positif f(x)=x²−2. Hitung taksiran di setiap baris, mulai dari data awal yang disediakan.',
      mode==='Biseksi'?'Bagi selang menjadi dua. Pertahankan setengah selang yang memuat perubahan tanda.':mode==='Regula falsi'?'Gunakan potongan garis sekan dengan sumbu x. Pertahankan selang yang mengapit perubahan tanda.':sec?'Gunakan dua taksiran terbaru untuk menarik garis sekan. Periksa penyebut selisih nilai fungsi.':mode==='Titik tetap'?'Gunakan g(x)=(x+2/x)/2. Iterasi mengikuti x baru=g(x lama).':'Hitung x baru=x−f(x)/f′(x), dengan f′(x)=2x.',bracket?['k','Bawah','Atas','Taksiran']:sec?['k','x lama','x kini','Taksiran']:['k','x kini','Taksiran'],rows,a,{x:'A',y:bracket||sec?'D':'C',from:2,to:8,kind:'iter'},'Pengulangan · Metode akar persamaan');
  }
  for(const gs of [false,true]){
    const rows=[[0,0,0]],a={};for(let i=3;i<=10;i++){const p=i-1;rows.push([i-2]);a['B'+i]='=(9-C'+p+')/4';a['C'+i]='=(7-B'+(gs?i:p)+')/3';}
    add(gs?'gs':'jacobi',gs?'Gauss–Seidel':'Jacobi','Sistem linier','6–7','Dekati solusi 4x+y=9 dan x+3y=7 dari (0,0) selama delapan iterasi.',gs?'Perbarui x terlebih dahulu. Gunakan x yang baru saat menghitung y di baris yang sama.':'Hitung x dan y dari nilai pada baris sebelumnya. Dominasi diagonal pada sistem ini mendukung konvergensi.',['k','x','y'],rows,a,{x:'A',y:'B',y2:'C',from:2,to:10,kind:'iter'},'Week 6–7 · Latihan SPL');
  }
  const xs=[1,2,3,4,5,6,7,9,11,13,15,17,19];
  const ys=[1.10517,2.44281,4.04958,5.96730,8.24361,10.93271,14.09627,22.13643,33.04583,47.70086,67.22534,93.05711,127.03199];
  const mixedRows=xs.map((x,i)=>[x,ys[i]]), mixed={};
  mixedRows.push([],['Bagian','h','Trapesium','Simp. 1/3','Simp. 3/8'],['[1,7]'],['[7,19]'],['Integral'],['Galat |E|'],['Eksak',701.19588]);
  for(const [r,start] of [[17,2],[18,8]]){
    mixed['B'+r]='=A'+(start+1)+'-A'+start;
    for(const [c,f,w] of [['C','B'+r+'/2',[1,2,2,2,2,2,1]],['D','B'+r+'/3',[1,4,2,4,2,4,1]],['E','3*B'+r+'/8',[1,3,3,2,3,3,1]]]){
      mixed[c+r]='='+f+'*('+w.map((v,i)=>(v===1?'':v+'*')+'B'+(start+i)).join('+')+')';
    }
  }
  for(const c of ['C','D','E']){mixed[c+'19']='=SUM('+c+'17:'+c+'18)';mixed[c+'20']='=ABS($B$21-'+c+'19)';}
  add('mixed','Integral dua interval',integ,'13–14','Gunakan data x exp(0.1x) dari kuis untuk menghitung integral [1,19]. Bandingkan tiga metode dan cari galat mutlak masing-masing.',
    'Pada [1,7] ada enam segmen dengan h=1. Pada [7,19] ada enam segmen dengan h=2. Hitung pendekatan tiap bagian dan jumlahkan. Titik x=7 menjadi ujung kedua bagian.', ['x','f(x)'],mixedRows,mixed,{x:'A',y:'B',from:2,to:14,kind:'area'},'Week 13–14 · Tes 7 no. 2 (kuis integral dari tabel)');

  // ===== Soal contoh dari slide kuliah =====
  function tag(like,refs,extra){const l=list[list.length-1];l.studyLike=like;l.studyRefs=refs;Object.assign(l,extra||{});}
  // Week 8: contoh SPNL pada slide
  for(const newton of [false,true]){
    const rows=[[0,0,0]],a={};
    for(let p=2;p<=5;p++){
      const x='B'+p,y='C'+p;
      if(newton){
        a['D'+p]='=3*'+x+'-COS('+y+')-0.5';a['E'+p]='='+x+'^2-81*'+y+'+1.06';a['F'+p]='=-243-2*'+x+'*SIN('+y+')';
        if(p<5){
          a['B'+(p+1)]='='+x+'+(81*D'+p+'+SIN('+y+')*E'+p+')/F'+p;
          a['C'+(p+1)]='='+y+'+(2*'+x+'*D'+p+'-3*E'+p+')/F'+p;
        }
      }else if(p<5){a['B'+(p+1)]='=(COS('+y+')+0.5)/3';a['C'+(p+1)]='=('+x+'^2+1.06)/81';}
      if(p<5)rows.push([p-1]);
    }
    add(newton?'ppt8-newton':'ppt8-fixed','Slide W8 · SPNL '+(newton?'metode Newton':'iterasi satu titik'),sys,8,'Selesaikan 3x₁−cos x₂−1/2=0 dan x₁²−81x₂+1,06=0 dari (0, 0) sampai iterasi ke-3 dengan '+(newton?'metode Newton.':'iterasi satu titik.'),
      newton?'Jacobian memiliki baris (3, sin x₂) dan (2x₁, −81). Hitung F₁, F₂, dan det J di tiap baris, lalu perbarui x dengan x + Δx, dengan J Δx = −F. Periksa det J sebelum membagi.':'Susun x₁=(cos x₂+1/2)/3 dan x₂=(x₁²+1,06)/81. Hitung keduanya dari baris lama. Nilai tebakan tidak perlu dekat, karena turunan g kecil pada daerah iterasi.',
      newton?['k','x₁','x₂','F₁','F₂','det J']:['k','x₁','x₂'],rows,a,{x:'A',y:'B',y2:'C',from:2,to:5,kind:'iter'},'Week 8 · Contoh SPNL pada slide');
    tag(newton?'newton':'fixed',newton?'D2 E2 F2 B3 C3':'B3 C3 B4');
  }
  // Week 11: turunan Lagrange pada slide
  {
    const ans={};
    for(let i=2;i<=4;i++){const [j,k]=[2,3,4].filter(n=>n!==i),den='((A'+i+'-A'+j+')*(A'+i+'-A'+k+'))';
      ans['C'+i]='=(2*$B$6-A'+j+'-A'+k+')/'+den;ans['D'+i]='=B'+i+'*C'+i;}ans.B7='=SUM(D2:D4)';
    add('lag-d-ppt11','Slide W11 · Turunan Lagrange f′(3,5)',deriv,11,'Diketahui f(1)=4,175, f(3)=8,4, dan f(4)=9,355. Hitung f′(3,5) dengan metode Lagrange.',
      'Turunan pembilang (x−xⱼ)(x−xₖ) ialah 2x−xⱼ−xₖ, sedangkan penyebutnya konstan. Jumlahkan yᵢL′ᵢ di x=3,5.',
      ['x','f(x)','L′ᵢ','Kontribusi'],[[1,4.175],[3,8.4],[4,9.355],[],['Target x',3.5],['Turunan']],ans,{x:'A',y:'B',from:2,to:4,kind:'deriv',target:'B6',result:'B7'},'Week 11 · Contoh Lagrange pada slide');
    tag('lag-d','C2 C3 D3 B7');
  }
  // Week 13–14: latihan integral pada slide
  const xsin={id:'ppt17',title:'Slide W13–14 · ∫x sin x dx',ranges:[[0,6],[0,3],[0,9]],expr:c=>'='+c+'*SIN('+c+')',F:x=>Math.sin(x)-x*Math.cos(x)};
  for(const method of ['Trapesium','Simpson 1/3','Simpson 3/8']){
    const trap=method==='Trapesium',third=method==='Simpson 1/3',key=trap?'trap':third?'s13':'s38';
    const weights=trap?[1,2,2,2,2,2,1]:third?[1,4,2,4,2,4,1]:[1,3,3,2,3,3,1],[lo,hi]=xsin.ranges[0];
    const rows=weights.map((w,i)=>[lo+i*(hi-lo)/6,null,w]);rows.push([],['h'],['Integral'],['I eksak',Number((xsin.F(hi)-xsin.F(lo)).toFixed(10))],['Galat %']);
    const a={};for(let i=2;i<=8;i++){a['B'+i]=xsin.expr('A'+i);a['D'+i]='=B'+i+'*C'+i;}
    a.B10='=A3-A2';a.B11='='+(trap?'B10/2':third?'B10/3':'3*B10/8')+'*SUM(D2:D8)';a.B13='=ABS((B12-B11)/B12)*100';
    add(xsin.id+'-'+key,xsin.title+' · '+method,integ,'13–14','Hitung I=∫₀⁶ x sin x dx dengan '+method+' memakai enam segmen. Hasil eksak −6,0404372181. Hitung f(x), kontribusi berbobot, integral, dan galat relatif (%).',
      (trap?'Garis lurus pada tiap segmen. Faktor akhir h/2.':third?'Parabola pada tiap dua segmen. Faktor akhir h/3.':'Kubik pada tiap tiga segmen. Faktor akhir 3h/8.')+' Perhatikan tanda: x sin x bernilai negatif pada sebagian selang.',
      ['x','f(x)','Bobot','Bobot × f'],rows,a,{x:'A',y:'B',from:2,to:8,kind:'area'},'Week 13–14 · Latihan slide 17');
    tag(key,'D2 D3 B10 B11 B13',{variant:(orig,v)=>{
      const [s0,e0]=xsin.ranges[v],l={...orig,base:{...orig.base}};
      for(let j=0;j<7;j++)l.base['A'+(j+2)]=Number((s0+j*(e0-s0)/6).toFixed(6));
      l.base.B12=Number((xsin.F(e0)-xsin.F(s0)).toFixed(10));l.task=l.task.replace('∫₀⁶','∫'+s0+'^'+e0).replace('−6,0404372181',String(l.base.B12).replace('.',','));
      l.source+=' · Variasi latihan';return l;}});
  }
  // Slide 16: Simpson 3/8 dari tabel sembilan segmen
  {
    const xs9=[2,2.5,3,3.5,4,4.5,5,5.5,6,6.5],fs9=[2.08,1.19,0.83,0.64,0.52,0.44,0.39,0.34,0.31,0.29],w=[1,3,3,2,3,3,2,3,3,1];
    const rows=xs9.map((x,i)=>[x,fs9[i],w[i]]);rows.push([],['h'],['Integral']);const a={};
    for(let i=2;i<=11;i++)a['D'+i]='=B'+i+'*C'+i;a.B13='=A3-A2';a.B14='=3*B13/8*SUM(D2:D11)';
    add('ppt16-s38','Slide W13–14 · Simpson 3/8 dari tabel',integ,'13–14','Hitung ∫ f(x) dx pada [2, 6,5] dengan Simpson 3/8 dari data tabel. Ada sembilan segmen, jadi jumlahnya kelipatan tiga.',
      'Kelompokkan tiga segmen per panel. Bobot awalnya 1,3,3,2,3,3,2,3,3,1. Titik di sambungan antarpanel mendapat bobot 2. Faktor akhirnya 3h/8.',
      ['x','f(x)','Bobot','Bobot × f'],rows,a,{x:'A',y:'B',from:2,to:11,kind:'area'},'Week 13–14 · Contoh slide 16');
    tag('s38','D2 D3 B13 B14',{variant:(orig,v)=>{const k=1+.25*v,l={...orig,base:{...orig.base}};for(let r=2;r<=11;r++)l.base['B'+r]=Number((k*l.base['B'+r]).toFixed(5));l.task+=' Semua nilai f(x) dikalikan '+k+'.';l.source+=' · Variasi latihan';return l;}});
  }
  // Slide 18: data tidak seragam dan bagian berbeda h
  {
    const t1=[0,2,4,5,6,7,8],f1=[3,1.1,1.3,2,2.3,2,1.8],mix={};
    const rows=t1.map((t,i)=>[t,f1[i]]);rows.push([],['Bagian','h','Trapesium','Simp. 1/3'],['[0,4]'],['[4,8]'],['Integral']);
    mix.B11='=A3-A2';mix.B12='=A6-A5';
    mix.C11='=B11/2*(B2+2*B3+B4)';mix.D11='=B11/3*(B2+4*B3+B4)';
    mix.C12='=B12/2*(B4+2*(B5+B6+B7)+B8)';mix.D12='=B12/3*(B4+4*B5+2*B6+4*B7+B8)';
    mix.C13='=SUM(C11:C12)';mix.D13='=SUM(D11:D12)';
    add('ppt18-mixed','Slide W13–14 · Data dengan dua lebar langkah',integ,'13–14','Hitung ∫₀⁸ f(t) dt dari tabel. Pada [0,4] lebar langkah 2, pada [4,8] lebar langkah 1. Pakai Trapesium dan Simpson 1/3, lalu jumlahkan kedua bagian.',
      'Pecah di t=4 karena h berubah. Bagian [0,4] punya 2 segmen, bagian [4,8] punya 4 segmen. Keduanya genap, jadi Simpson 1/3 bisa dipakai. Simpson 3/8 tidak cocok karena jumlah segmennya bukan kelipatan tiga.',
      ['t','f(t)'],rows,mix,{x:'A',y:'B',from:2,to:8,kind:'area'},'Week 13–14 · Latihan slide 18 no. 1');
    tag('mixed','B11 C11 D12 C13 D13',{variant:(orig,v)=>{const k=1+.5*v,l={...orig,base:{...orig.base}};for(let r=2;r<=8;r++)l.base['B'+r]=Number((k*l.base['B'+r]).toFixed(5));l.task+=' Semua nilai f(t) dikalikan '+k+'.';l.source+=' · Variasi latihan';return l;}});
    const t2=[0,2,4,6,8],f2=[12,20.5,29.1,32.7,40],b={};
    const r2=t2.map((t,i)=>[t,f2[i]]);r2.push([],['h'],['Trapesium'],['Simpson 1/3']);
    b.B8='=A3-A2';b.B9='=B8/2*(B2+2*(B3+B4+B5)+B6)';b.B10='=B8/3*(B2+4*B3+2*B4+4*B5+B6)';
    add('ppt18-uniform','Slide W13–14 · Tabel empat segmen',integ,'13–14','Hitung ∫₀⁸ f(t) dt dari lima titik dengan lebar langkah sama. Gunakan Trapesium dan Simpson 1/3.',
      'Empat segmen memakai lima titik. Trapesium dipakai pada jumlah segmen berapa saja. Simpson 1/3 butuh jumlah segmen genap, dan di sini dua panel parabola cukup.',
      ['t','f(t)'],r2,b,{x:'A',y:'B',from:2,to:6,kind:'area'},'Week 13–14 · Latihan slide 18 no. 2');
    tag('s13','B8 B9 B10',{variant:(orig,v)=>{const k=1+.5*v,l={...orig,base:{...orig.base}};for(let r=2;r<=6;r++)l.base['B'+r]=Number((k*l.base['B'+r]).toFixed(5));l.task+=' Semua nilai f(t) dikalikan '+k+'.';l.source+=' · Variasi latihan';return l;}});
  }

  // ===== Soal dari file latihan kelas (gregory.xlsx, lagrange.xlsx, SPNL KP C.xlsx) =====
  {
    const cfgXl={points:[[1.5,26.03],[2,39.6],[2.5,55.63],[3,74],[3.5,95.03]],target:3.2,tag:'xl',label:'Latihan kelas · ',what:'y(3,2)',source:'Week 9 · File latihan gregory.xlsx'};
    gregory(false,cfgXl);gregory(true,cfgXl);
    for(const back of [false,true]){
      const a={},n=back?6:2,sg=back?'+':'-';
      for(let j=2;j<=5;j++)for(let i=2;i<=6;i++){if(back?i<j+1:i>7-j)continue;const q=GridMath.cols[j-1];a[GridMath.cols[j]+i]=back?'='+q+i+'-'+q+(i-1):'='+q+(i+1)+'-'+q+i;}
      a.B9='=A3-A2';a.B10='=(B8-A'+n+')/B9';
      a.B11='=(C'+n+'+(2*B10'+sg+'1)*D'+n+'/2+(3*B10^2'+sg+'6*B10+2)*E'+n+'/6+(2*B10^3'+sg+'9*B10^2+11*B10'+sg+'3)*F'+n+'/12)/B9';
      add('der-xl-'+(back?'mundur':'maju'),'Latihan kelas · Turunan Gregory '+(back?'mundur':'maju')+' orde 4',deriv,11,'Hitung f′(3,2) dari lima titik dengan Gregory '+(back?'mundur':'maju')+' orde empat. Lengkapi tabel beda, h, s, lalu turunan.',
        'Turunkan polinom Gregory terhadap s, lalu bagi dengan h karena s=(x−x acuan)/h. Pada orde empat ada empat suku beda: Δ, Δ², Δ³, dan Δ⁴.',
        ['x','f(x)','Beda 1','Beda 2','Beda 3','Beda 4'],[[1.5,26.03],[2,39.6],[2.5,55.63],[3,74],[3.5,95.03],[],['Target x',3.2],['h'],['s'],['Turunan']],a,{x:'A',y:'B',from:2,to:6,kind:'deriv',target:'B8',result:'B11'},'Week 11 · File latihan gregory.xlsx');
      tag('derivative',back?'C3 D4 B9 B10 B11':'C2 D2 B9 B10 B11');
    }
    // Lagrange derajat 1 dan 2 beserta galat pendekatan
    const a={};
    for(let i=2;i<=4;i++){const o=[2,3,4].filter(m=>m!==i);
      a['C'+i]='=($B$6-A'+o[0]+')/(A'+i+'-A'+o[0]+')*($B$6-A'+o[1]+')/(A'+i+'-A'+o[1]+')';a['D'+i]='=B'+i+'*C'+i;}
    a.E3='=($B$6-A4)/(A3-A4)';a.E4='=($B$6-A3)/(A4-A3)';a.F3='=B3*E3';a.F4='=B4*E4';
    a.B7='=SUM(D2:D4)';a.B8='=SUM(F3:F4)';a.B9='=ABS((B7-B8)/B7)*100';
    add('lag-xl-cmp','Latihan kelas · Lagrange derajat 1 dan 2',inter,10,'Hitung f(3) dengan Lagrange derajat 2 (tiga titik) dan derajat 1 (dua titik terdekat, x=2,5 dan 3,6). Lalu hitung galat relatif (%) antara keduanya.',
      'Derajat 2 memakai ketiga titik, derajat 1 hanya memakai dua titik di sekitar x=3. Selisih keduanya menunjukkan seberapa stabil taksiran: |P₂−P₁|/|P₂|×100%. Kunci target dengan $B$6.',
      ['x','y','L (der. 2)','L × y','L (der. 1)','L × y'],[[1.4,23.6],[2.5,55.63],[3.6,99.5],[],['Target x',3],['f(3) derajat 2'],['f(3) derajat 1'],['Galat relatif (%)']],a,{x:'A',y:'B',from:2,to:4,kind:'inter',target:'B6',result:'B7'},'Week 10 · File latihan lagrange.xlsx');
    tag('lag','C2 D2 D4 B7');
    // SPNL latihan kelas (SPNL KP C.xlsx): konstanta persamaan kedua = 1
    {
      const rows=[[0,0,0]],f={};
      for(let p=2;p<=8;p++){const x='B'+p,y='C'+p;
        f['D'+p]='=ABS((1/3)*(-SIN('+y+')))';f['E'+p]='=ABS((1/81)*(2*'+x+'))';
        if(p<8){f['B'+(p+1)]='=(COS('+y+')+1/2)/3';f['C'+(p+1)]='=('+x+'^2+1)/81';rows.push([p-1]);}
      }
      add('spnl-kpc-fixed','Latihan kelas · SPNL iterasi satu titik',sys,8,'Selesaikan 3x₁−cos x₂−1/2=0 dan x₁²−81x₂+1=0 dari (0, 0). Isi tabel, cek dua syarat konvergensi di tiap baris, dan baca akar pada iterasi ke-3.',
        'Ubah menjadi x₁=g₁=(cos x₂+1/2)/3 dan x₂=g₂=(x₁²+1)/81. Syarat 1 ialah |∂g₁/∂x₁|+|∂g₁/∂x₂| dan syarat 2 ialah |∂g₂/∂x₁|+|∂g₂/∂x₂|. Keduanya harus kurang dari 1. Pada soal ini ∂g₁/∂x₁=0 dan ∂g₂/∂x₂=0.',
        ['k','x₁','x₂','Syarat 1','Syarat 2'],rows,f,{x:'A',y:'B',y2:'C',from:2,to:8,kind:'iter'},'Week 8 · File latihan SPNL KP C.xlsx');
      tag('fixed','B3 C3 D2 E2');
      const r2=[[0,0,0]],g={};
      for(let p=2;p<=5;p++){const x='B'+p,y='C'+p;
        g['D'+p]='=3*'+x+'-COS('+y+')-0.5';g['E'+p]='='+x+'^2-81*'+y+'+1';g['F'+p]='=(3*(-81))-((2*'+x+')*SIN('+y+'))';
        if(p<5){g['B'+(p+1)]='='+x+'-(1/F'+p+')*((-81*D'+p+')+(-SIN('+y+')*E'+p+'))';g['C'+(p+1)]='='+y+'-(1/F'+p+')*((-2*'+x+')*D'+p+'+(3*E'+p+'))';r2.push([p-1]);}
      }
      add('spnl-kpc-newton','Latihan kelas · SPNL Newton dengan Jacobian',sys,8,'Selesaikan sistem yang sama dengan metode Newton dari (0, 0) sampai iterasi ke-3. Isi F₁, F₂, dan determinan D, lalu perbarui x₁ dan x₂.',
        'Jacobian J memiliki baris (3, sin x₂) dan (2x₁, −81). Determinannya D=3·(−81)−2x₁·sin x₂. Invers J ialah (1/D) dikali matriks [[−81, −sin x₂],[−2x₁, 3]]. Nilai baru = nilai lama − J⁻¹F.',
        ['k','x₁','x₂','F₁','F₂','D'],r2,g,{x:'A',y:'B',y2:'C',from:2,to:5,kind:'iter'},'Week 8 · File latihan SPNL KP C.xlsx');
      tag('newton','D2 E2 F2 B3 C3');
    }
  }
  return list;
})();
