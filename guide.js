/* Panduan langkah demi langkah di bagian Konsep. Angka contoh berasal dari file latihan kelas dan sudah dicek ulang. */
const conceptGuides = {
  gmaju: {
    title: 'Newton–Gregory maju',
    when: 'Dipakai kalau jarak antar-x sama dan x yang dicari dekat awal tabel.',
    steps: [
      'Cek jarak antar-x. Semua selisih x harus sama. Kalau tidak sama, pakai Lagrange.',
      'Buat tabel beda. Setiap kolom baru = angka bawah dikurangi angka atas dari kolom sebelumnya.',
      'Hitung h = x₁ − x₀, lalu s = (x − x₀) / h.',
      'Ambil angka PALING ATAS dari tiap kolom beda (Δy₀, Δ²y₀, Δ³y₀, ...).',
      'Susun: y = y₀ + s·Δy₀ + s(s−1)/2!·Δ²y₀ + s(s−1)(s−2)/3!·Δ³y₀ + ...',
      'Hitung tiap suku satu per satu, lalu jumlahkan.'
    ],
    example: [
      'Data: x = 1,5 ; 2 ; 2,5 ; 3 ; 3,5 dan y = 26,03 ; 39,6 ; 55,63 ; 74 ; 95,03. Cari y(3,2).',
      'Beda 1: 13,57 ; 16,03 ; 18,37 ; 21,03. Beda 2: 2,46 ; 2,34 ; 2,66. Beda 3: −0,12 ; 0,32. Beda 4: 0,44.',
      'h = 2 − 1,5 = 0,5. s = (3,2 − 1,5) / 0,5 = 3,4.',
      'Angka teratas: Δy₀ = 13,57 ; Δ²y₀ = 2,46 ; Δ³y₀ = −0,12 ; Δ⁴y₀ = 0,44.',
      'Suku 1 = 26,03. Suku 2 = 3,4 × 13,57 = 46,138. Suku 3 = 3,4×2,4/2 × 2,46 = 10,0368.',
      'Suku 4 = 3,4×2,4×1,4/6 × (−0,12) = −0,22848. Suku 5 = 3,4×2,4×1,4×0,4/24 × 0,44 = 0,083776.',
      'Jumlah = 82,060096. Jadi y(3,2) ≈ 82,060096.'
    ],
    pitfalls: ['Mengambil angka beda dari baris yang salah. Pada metode maju, selalu baris paling atas.', 'Lupa bahwa faktor s dikurangi: s, s−1, s−2, s−3.']
  },
  gmundur: {
    title: 'Newton–Gregory mundur',
    when: 'Dipakai kalau jarak antar-x sama dan x yang dicari dekat akhir tabel.',
    steps: [
      'Cek jarak antar-x sama, lalu buat tabel beda. Angka tabelnya sama persis dengan metode maju.',
      'Hitung h = x₁ − x₀, lalu s = (x − xₙ) / h. Titik acuan sekarang adalah x TERAKHIR, jadi s biasanya negatif.',
      'Ambil angka PALING BAWAH dari tiap kolom beda (∇yₙ, ∇²yₙ, ∇³yₙ, ...).',
      'Susun: y = yₙ + s·∇yₙ + s(s+1)/2!·∇²yₙ + s(s+1)(s+2)/3!·∇³yₙ + ...',
      'Hitung tiap suku, lalu jumlahkan.'
    ],
    example: [
      'Data sama: x = 1,5 sampai 3,5 dan y = 26,03 ; 39,6 ; 55,63 ; 74 ; 95,03. Cari y(3,2).',
      'h = 0,5. s = (3,2 − 3,5) / 0,5 = −0,6.',
      'Angka terbawah: 21,03 ; 2,66 ; 0,32 ; 0,44.',
      'Suku 1 = 95,03. Suku 2 = −0,6 × 21,03 = −12,618. Suku 3 = (−0,6)(0,4)/2 × 2,66 = −0,3192.',
      'Suku 4 = (−0,6)(0,4)(1,4)/6 × 0,32 = −0,01792. Suku 5 = (−0,6)(0,4)(1,4)(2,4)/24 × 0,44 = −0,014784.',
      'Jumlah = 82,060096. Hasilnya sama dengan metode maju karena keduanya memakai kelima titik.'
    ],
    pitfalls: ['Memakai x pertama sebagai acuan. Pada metode mundur acuannya x terakhir.', 'Tanda s salah. Faktornya s, s+1, s+2, bukan s−1.']
  },
  lag: {
    title: 'Interpolasi Lagrange',
    when: 'Dipakai untuk jarak antar-x berapa saja. Derajat n memakai n+1 titik.',
    steps: [
      'Tulis titik-titiknya. Derajat 2 butuh 3 titik, derajat 1 butuh 2 titik.',
      'Untuk titik ke-i, hitung bobot Lᵢ. Pembilang: kalikan (x − xⱼ) untuk semua titik lain. Penyebut: kalikan (xᵢ − xⱼ) untuk titik lain yang sama.',
      'Kalikan bobot dengan nilai y titik itu: Lᵢ × yᵢ.',
      'Jumlahkan semua Lᵢ × yᵢ. Itu hasil interpolasi.',
      'Cek cepat: jumlah semua Lᵢ harus tepat 1.',
      'Di Excel, kunci sel target dengan tanda $ (misalnya $B$6) supaya tidak bergeser saat rumus disalin.'
    ],
    example: [
      'Data: (1,4 ; 23,6), (2,5 ; 55,63), (3,6 ; 99,5). Cari f(3).',
      'L₀ = (3−2,5)(3−3,6) / ((1,4−2,5)(1,4−3,6)) = (0,5)(−0,6) / ((−1,1)(−2,2)) = −0,3 / 2,42 = −0,123967.',
      'L₁ = (3−1,4)(3−3,6) / ((2,5−1,4)(2,5−3,6)) = 0,793388. L₂ = (3−1,4)(3−2,5) / ((3,6−1,4)(3,6−2,5)) = 0,330579.',
      'Cek: −0,123967 + 0,793388 + 0,330579 = 1.',
      'Kontribusi: −0,123967×23,6 = −2,925620 ; 0,793388×55,63 = 44,136198 ; 0,330579×99,5 = 32,892562.',
      'f(3) ≈ 74,103140 (derajat 2). Dengan derajat 1 (titik 2,5 dan 3,6) hasilnya 75,570909.',
      'Galat relatif antar-derajat = |74,103140 − 75,570909| / 74,103140 × 100% ≈ 1,98%.'
    ],
    pitfalls: ['Lupa mengunci x target, sehingga rumus bergeser ketika di-copy.', 'Penyebut memakai x target. Penyebut hanya berisi selisih antar-titik data.']
  },
  dgmaju: {
    title: 'Turunan numerik dengan Gregory maju',
    when: 'Dipakai untuk mencari f′(x) dari data berjarak sama, dengan x dekat awal tabel.',
    steps: [
      'Buat tabel beda dan hitung h serta s = (x − x₀)/h, sama seperti interpolasi maju.',
      'Turunkan polinom Gregory terhadap s. Hasilnya: Δy₀ + (2s−1)/2·Δ²y₀ + (3s²−6s+2)/6·Δ³y₀ + (2s³−9s²+11s−3)/12·Δ⁴y₀.',
      'Bagi seluruh hasil dengan h, karena s = (x − x₀)/h sehingga ds/dx = 1/h.',
      'Untuk orde 3, cukup sampai suku Δ³y₀.'
    ],
    example: [
      'Data: x = 1,5 sampai 3,5 dan y = 26,03 ; 39,6 ; 55,63 ; 74 ; 95,03. Cari f′(3,2) dengan orde 4.',
      'h = 0,5, s = 3,4. Angka teratas: 13,57 ; 2,46 ; −0,12 ; 0,44.',
      'Suku 1 = 13,57. Suku 2 = (2·3,4−1)/2 × 2,46 = 2,9 × 2,46 = 7,134.',
      'Suku 3 = (3·3,4²−6·3,4+2)/6 × (−0,12) = 16,28/6 × (−0,12) = −0,3256.',
      'Suku 4 = (2·3,4³−9·3,4²+11·3,4−3)/12 × 0,44 = 0,32883.',
      'Jumlah = 13,57 + 7,134 − 0,3256 + 0,32883 = 20,70723. Bagi h: 20,70723 / 0,5 ≈ 41,41445.'
    ],
    pitfalls: ['Lupa membagi dengan h di akhir.', 'Memakai rumus interpolasi (s, s−1, ...) lalu tidak menurunkannya.']
  },
  dgmundur: {
    title: 'Turunan numerik dengan Gregory mundur',
    when: 'Dipakai untuk mencari f′(x) dari data berjarak sama, dengan x dekat akhir tabel.',
    steps: [
      'Buat tabel beda. Hitung h dan s = (x − xₙ)/h.',
      'Ambil angka paling bawah dari tiap kolom beda.',
      'Hitung: ∇yₙ + (2s+1)/2·∇²yₙ + (3s²+6s+2)/6·∇³yₙ + (2s³+9s²+11s+3)/12·∇⁴yₙ.',
      'Bagi hasilnya dengan h.'
    ],
    example: [
      'Data sama seperti sebelumnya. h = 0,5, s = −0,6. Angka terbawah: 21,03 ; 2,66 ; 0,32 ; 0,44.',
      'Hasil akhir f′(3,2) ≈ 41,41445, sama dengan metode maju karena memakai kelima titik yang sama.'
    ],
    pitfalls: ['Tanda pada rumus: mundur memakai (2s+1), maju memakai (2s−1).']
  },
  dlag: {
    title: 'Turunan numerik dengan Lagrange',
    when: 'Dipakai untuk f′(x) dari data yang jaraknya boleh tidak sama.',
    steps: [
      'Tulis bobot Lagrange Lᵢ(x) seperti biasa.',
      'Turunkan hanya bagian pembilang. Penyebut dan nilai yᵢ adalah konstanta.',
      'Untuk tiga titik: Lᵢ′(x) = (2x − xⱼ − xₖ) / ((xᵢ−xⱼ)(xᵢ−xₖ)).',
      'Hitung f′(x) = jumlah dari yᵢ × Lᵢ′(x).'
    ],
    example: [
      'Data: (1 ; 4,175), (3 ; 8,4), (4 ; 9,355). Cari f′(3,5).',
      'L₀′ = (7−3−4) / ((1−3)(1−4)) = 0 / 6 = 0.',
      'L₁′ = (7−1−4) / ((3−1)(3−4)) = 2 / (−2) = −1.',
      'L₂′ = (7−1−3) / ((4−1)(4−3)) = 3 / 3 = 1.',
      'f′(3,5) = 4,175×0 + 8,4×(−1) + 9,355×1 = 0,955.'
    ],
    pitfalls: ['Menurunkan penyebut juga. Penyebut tidak berubah.', 'Menjumlahkan Lᵢ′ saja tanpa mengalikan dengan yᵢ.']
  },
  jacobi: {
    title: 'Metode Jacobi',
    when: 'Dipakai untuk menyelesaikan sistem persamaan linier secara iterasi.',
    steps: [
      'Pindahkan tiap persamaan menjadi satu variabel di kiri: persamaan ke-1 untuk x₁, ke-2 untuk x₂, dan seterusnya.',
      'Cek diagonal dominan: angka di diagonal sebaiknya lebih besar dari jumlah angka lain di barisnya. Ini membantu iterasi mendekat.',
      'Mulai dari tebakan awal, biasanya (0, 0, 0).',
      'Hitung SEMUA variabel baru memakai nilai dari baris sebelumnya.',
      'Hitung galat relatif tiap variabel: ea = |(baru − lama) / baru| × 100%.',
      'Berhenti kalau ea terbesar lebih kecil dari es = 0,5 × 10^(2 − n)%, dengan n jumlah angka signifikan.'
    ],
    example: [
      'Sistem: 5x₁−2x₂+3x₃=−1 ; −3x₁+9x₂+x₃=2 ; 2x₁−x₂−7x₃=3. Mulai dari (0,0,0).',
      'x₁ = (−1 + 2x₂ − 3x₃)/5 ; x₂ = (2 + 3x₁ − x₃)/9 ; x₃ = (3 − 2x₁ + x₂)/(−7).',
      'Iterasi 1: x₁ = −1/5 = −0,2 ; x₂ = 2/9 = 0,222222 ; x₃ = 3/(−7) = −0,428571.',
      'Iterasi 2 memakai nilai iterasi 1 untuk ketiganya: x₁ = (−1 + 2·0,222222 − 3·(−0,428571))/5 = 0,146032.',
      'Untuk 5 angka signifikan, es = 0,0005%. Batas itu tercapai di iterasi ke-12.',
      'Hasil akhir: x₁ ≈ 0,18612 ; x₂ ≈ 0,33123 ; x₃ ≈ −0,42271.'
    ],
    pitfalls: ['Memakai x₁ baru untuk menghitung x₂ pada iterasi yang sama. Itu ciri Gauss–Seidel, bukan Jacobi.', 'Membagi ea dengan nilai lama. Pembaginya nilai baru.']
  },
  gs: {
    title: 'Metode Gauss–Seidel',
    when: 'Sama seperti Jacobi, tetapi nilai baru langsung dipakai. Biasanya lebih cepat.',
    steps: [
      'Ubah tiap persamaan menjadi satu variabel di kiri, sama seperti Jacobi.',
      'Mulai dari tebakan awal (0, 0, 0).',
      'Hitung x₁ baru dari nilai lama.',
      'Hitung x₂ baru memakai x₁ BARU, dan x₃ lama.',
      'Hitung x₃ baru memakai x₁ BARU dan x₂ BARU.',
      'Hitung ea dan hentikan saat ea terbesar lebih kecil dari es.'
    ],
    example: [
      'Sistem sama seperti Jacobi. Mulai dari (0,0,0).',
      'x₁ = (−1 + 0 − 0)/5 = −0,2.',
      'x₂ = (2 + 3·(−0,2) − 0)/9 = 1,4/9 = 0,155556. Perhatikan: memakai x₁ = −0,2, bukan 0.',
      'x₃ = (3 − 2·(−0,2) + 0,155556)/(−7) = −0,507937.',
      'Untuk es = 0,0005%, Gauss–Seidel selesai di iterasi ke-8, lebih cepat dari Jacobi (iterasi ke-12).',
      'Hasil akhir: x₁ ≈ 0,18612 ; x₂ ≈ 0,33123 ; x₃ ≈ −0,42271.'
    ],
    pitfalls: ['Memakai nilai lama untuk variabel yang baru saja dihitung.']
  },
  sfix: {
    title: 'Sistem nonlinier: iterasi satu titik',
    when: 'Dipakai untuk mencari titik potong dua kurva dengan cara menebak lalu memperbaiki.',
    steps: [
      'Ubah f₁ = 0 menjadi x₁ = g₁(x₁, x₂), dan f₂ = 0 menjadi x₂ = g₂(x₁, x₂).',
      'Cek syarat konvergensi di sekitar tebakan: |∂g₁/∂x₁| + |∂g₁/∂x₂| < 1 dan |∂g₂/∂x₁| + |∂g₂/∂x₂| < 1.',
      'Mulai dari tebakan awal (x₁, x₂).',
      'Hitung x₁ baru dan x₂ baru dari nilai lama. Keduanya memakai baris sebelumnya.',
      'Ulangi sampai jumlah iterasi yang diminta, lalu baca akarnya.'
    ],
    example: [
      'Sistem: 3x₁ − cos x₂ − 1/2 = 0 dan x₁² − 81x₂ + 1 = 0. Tebakan awal (0, 0).',
      'g₁ = (cos x₂ + 1/2)/3 dan g₂ = (x₁² + 1)/81.',
      'Syarat 1 = |(1/3)(−sin x₂)| dan syarat 2 = |(1/81)(2x₁)|. Nilainya sekitar 0,005 dan 0,012, jadi < 1 dan konvergen.',
      'Iterasi 1: x₁ = (cos 0 + 0,5)/3 = 0,5 ; x₂ = (0² + 1)/81 = 0,012346.',
      'Iterasi 2: x₁ = (cos 0,012346 + 0,5)/3 = 0,499975 ; x₂ = (0,5² + 1)/81 = 0,015432.',
      'Iterasi 3: x₁ ≈ 0,49996 ; x₂ ≈ 0,015432.'
    ],
    pitfalls: ['Memakai x₁ baru untuk menghitung x₂ di baris yang sama.', 'Lupa cek syarat konvergensi. Kalau ≥ 1, iterasi bisa menjauh.']
  },
  snew: {
    title: 'Sistem nonlinier: metode Newton',
    when: 'Lebih cepat mendekati akar daripada iterasi satu titik, tetapi butuh turunan.',
    steps: [
      'Tulis F₁ dan F₂ dengan ruas kanan nol.',
      'Susun matriks Jacobian J: baris 1 = (∂F₁/∂x₁, ∂F₁/∂x₂), baris 2 = (∂F₂/∂x₁, ∂F₂/∂x₂).',
      'Hitung determinan D = ad − bc. Kalau D = 0, langkah Newton tidak bisa dilakukan.',
      'Hitung F₁ dan F₂ di titik sekarang.',
      'Perbarui: nilai baru = nilai lama − J⁻¹·F. Untuk matriks 2×2, J⁻¹ = (1/D) × [[d, −b], [−c, a]].',
      'Ulangi dari titik yang baru.'
    ],
    example: [
      'Sistem: F₁ = 3x₁ − cos x₂ − 1/2 dan F₂ = x₁² − 81x₂ + 1. Tebakan (0, 0).',
      'J = [[3, sin x₂], [2x₁, −81]]. Di (0,0): J = [[3, 0], [0, −81]], jadi D = 3(−81) − 0 = −243.',
      'F₁ = 0 − 1 − 0,5 = −1,5 dan F₂ = 0 − 0 + 1 = 1.',
      'x₁ baru = 0 − (1/−243)·((−81)(−1,5) + (−0)(1)) = 121,5/243 = 0,5.',
      'x₂ baru = 0 − (1/−243)·((−0)(−1,5) + 3·1) = 3/243 = 0,012346.',
      'Setelah iterasi 3: x₁ ≈ 0,49996 dan x₂ ≈ 0,015432.'
    ],
    pitfalls: ['Salah tanda pada J⁻¹ (−b dan −c).', 'Mengalikan J⁻¹ dengan F dalam urutan terbalik.']
  },
  trap: {
    title: 'Integral dengan Trapesium',
    when: 'Dipakai untuk jumlah segmen berapa saja.',
    steps: ['Hitung h = (b − a) / n.', 'Hitung f(x) di semua titik.', 'Beri bobot 1 pada titik pertama dan terakhir, bobot 2 pada titik di tengah.', 'Integral ≈ h/2 × jumlah (bobot × f).'],
    example: ['Untuk ∫₀⁶ x sin x dx dengan 6 segmen: h = 1, hasil Trapesium ≈ −5,57665. Nilai eksak −6,04044.'],
    pitfalls: ['Memberi bobot 2 pada titik ujung.']
  },
  s13: {
    title: 'Integral dengan Simpson 1/3',
    when: 'Dipakai kalau jumlah segmen genap dan h sama.',
    steps: ['Cek jumlah segmen genap.', 'Hitung h = (b − a) / n.', 'Bobot: 1, 4, 2, 4, 2, ..., 4, 1.', 'Integral ≈ h/3 × jumlah (bobot × f).'],
    example: ['Untuk ∫₀⁶ x sin x dx dengan 6 segmen: h = 1, hasil ≈ −6,07096. Galatnya jauh lebih kecil daripada Trapesium.'],
    pitfalls: ['Memakai Simpson 1/3 pada jumlah segmen ganjil.']
  },
  s38: {
    title: 'Integral dengan Simpson 3/8',
    when: 'Dipakai kalau jumlah segmen kelipatan 3 dan h sama.',
    steps: ['Cek jumlah segmen kelipatan 3.', 'Hitung h = (b − a) / n.', 'Bobot: 1, 3, 3, 2, 3, 3, 2, ..., 3, 3, 1.', 'Integral ≈ 3h/8 × jumlah (bobot × f).'],
    example: ['Untuk ∫₀⁶ x sin x dx dengan 6 segmen: h = 1, hasil ≈ −6,11815. Untuk sembilan segmen pada tabel slide 16, hasilnya 2,8725.'],
    pitfalls: ['Titik sambungan antar-panel bobotnya 2, bukan 3.']
  },
  mixed: {
    title: 'Integral dengan dua lebar langkah',
    when: 'Dipakai kalau jarak antar-x berubah di tengah tabel.',
    steps: ['Cari titik tempat h berubah.', 'Pecah integral di titik itu menjadi dua bagian.', 'Hitung tiap bagian dengan rumus yang syaratnya terpenuhi.', 'Jumlahkan hasil kedua bagian.'],
    example: ['Tabel t = 0, 2, 4, 5, 6, 7, 8: bagian [0,4] punya h = 2 dan 2 segmen, bagian [4,8] punya h = 1 dan 4 segmen. Trapesium memberi 14,35 dan Simpson 1/3 memberi 13,7.'],
    pitfalls: ['Memakai satu h untuk seluruh tabel.']
  }
};
function guideFor(l) {
  const id = l.id, t = l.title || '';
  if (/^greg-.*(maju|forward)$/.test(id)) return conceptGuides.gmaju;
  if (/^greg-.*(mundur|back)$/.test(id)) return conceptGuides.gmundur;
  if (/^der-/.test(id)) return t.includes('mundur') ? conceptGuides.dgmundur : conceptGuides.dgmaju;
  if (/^lag-d/.test(id)) return conceptGuides.dlag;
  if (/^lag/.test(id)) return conceptGuides.lag;
  if (/^jacobi/.test(id)) return conceptGuides.jacobi;
  if (/^gs/.test(id)) return conceptGuides.gs;
  if (/fixed$/.test(id)) return conceptGuides.sfix;
  if (/newton$/.test(id) && l.group === 'Sistem nonlinier') return conceptGuides.snew;
  if (/^(trap|ppt17-trap)$/.test(id)) return conceptGuides.trap;
  if (/^(s13|ppt17-s13)$/.test(id)) return conceptGuides.s13;
  if (/^(s38|ppt17-s38|ppt16-s38)$/.test(id)) return conceptGuides.s38;
  if (/^(mixed|ppt18-)/.test(id)) return conceptGuides.mixed;
  return null;
}
