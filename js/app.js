// ===== Data & penyimpanan =====
let lowongan = [];            // diisi lewat AJAX dari data/lowongan.json
let pelamar = [];             // array data pelamar
try { pelamar = JSON.parse(localStorage.getItem('pelamar') || '[]'); } catch (e) { pelamar = []; }

function simpan() { try { localStorage.setItem('pelamar', JSON.stringify(pelamar)); } catch (e) {} }

// ===== Fungsi bantu =====
function sisaHari(tgl) {
  const hariIni = new Date(); hariIni.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(tgl) - hariIni) / 86400000);
}
function formatTgl(tgl) {
  return new Date(tgl).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
function cariLowongan(id) {
  for (let i = 0; i < lowongan.length; i++) {
    if (String(lowongan[i].id) === String(id)) return lowongan[i];
  }
  return null;
}
function notif(pesan, gagal) {
  $('#notif').stop(true, true).text(pesan).toggleClass('gagal', !!gagal).fadeIn(200).delay(3000).fadeOut(400);
}

// ===== AJAX (jQuery) =====
function muatData() {
  $('#pesanAjax').removeClass('ok err').text('Memuat data lowongan...');
  $.ajax({ url: 'data/lowongan.json', dataType: 'json' })
    .done(function (data) {
      lowongan = data;
      $('#pesanAjax').addClass('ok').text('Berhasil memuat ' + data.length + ' lowongan dari data/lowongan.json.');
      isiPilihanLowongan();
      tampilkanLowongan();
    })
    .fail(function () {
      $('#pesanAjax').addClass('err').text('Gagal memuat data. Buka lewat server (Live Server atau GitHub Pages), bukan klik dua kali file HTML.');
    });
}

function isiPilihanLowongan() {
  const $s = $('#posisi').html('<option value="">-- Pilih lowongan --</option>');
  for (let i = 0; i < lowongan.length; i++) {
    const j = lowongan[i];
    if (sisaHari(j.deadline) < 0) continue;            // lewati lowongan yang sudah ditutup
    $s.append($('<option>').val(j.id).text(j.posisi + ' – ' + j.perusahaan));
  }
}

// ===== Tampilkan daftar lowongan (jQuery) =====
function tampilkanLowongan() {
  const kata = $('#cari').val().toLowerCase().trim();
  const tipe = $('#filterTipe').val();
  const $list = $('#daftarLowongan').empty();
  let jumlah = 0;

  for (let i = 0; i < lowongan.length; i++) {
    const j = lowongan[i];
    if (tipe !== 'semua' && j.tipe !== tipe) continue;
    if (kata && (j.posisi + ' ' + j.perusahaan + ' ' + j.lokasi).toLowerCase().indexOf(kata) === -1) continue;

    const s = sisaHari(j.deadline);
    let info, kelas;
    if (s < 0) { info = 'Pendaftaran ditutup'; kelas = 'tutup'; }
    else if (s === 0) { info = 'Hari terakhir!'; kelas = 'dekat'; }
    else { info = s + ' hari lagi'; kelas = s <= 14 ? 'dekat' : ''; }

    let syarat = '';
    j.persyaratan.forEach(function (p) { syarat += '<li>' + p + '</li>'; });

    $list.append(
      '<article class="card ' + j.tipe + (s < 0 ? ' tutup' : '') + '" data-id="' + j.id + '">' +
        '<span class="badge ' + j.tipe + '">' + j.tipe + '</span>' +
        '<h3>' + j.posisi + '</h3>' +
        '<div><b>' + j.perusahaan + '</b></div>' +
        '<div class="meta">Lokasi: ' + j.lokasi + '<br>Tenggat: ' + formatTgl(j.deadline) +
        ' – <span class="sisa ' + kelas + '">' + info + '</span></div>' +
        '<div class="detail"><p>' + j.deskripsi + '</p><b>Persyaratan:</b><ul>' + syarat + '</ul><p>Imbalan: ' + j.gaji + '</p></div>' +
        '<div class="aksi"><button class="btn small btn-detail">Lihat detail</button>' +
        '<button class="btn lamar"' + (s < 0 ? ' disabled' : '') + '>Lamar</button></div>' +
      '</article>'
    );
    jumlah++;
  }
  $('#jumlah').text(jumlah + ' lowongan ditemukan');
  if (jumlah === 0) $list.html('<p class="kosong">Tidak ada lowongan yang cocok. Coba ubah kata kunci atau filter.</p>');
  $list.find('.card').hide().fadeIn(300);
}

// ===== Tabel pelamar (DOM murni) =====
function renderPelamar() {
  const tb = document.getElementById('tbPelamar');
  tb.innerHTML = '';
  if (pelamar.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7; td.textContent = 'Belum ada pelamar. Kirim lamaran lewat formulir di atas.';
    tr.appendChild(td); tb.appendChild(tr);
  }
  for (let i = 0; i < pelamar.length; i++) {
    const p = pelamar[i];
    const tr = document.createElement('tr');
    tr.dataset.id = p.id;
    [i + 1, p.nama, p.email, p.telepon, p.lowongan, formatTgl(p.tanggal)].forEach(function (isi) {
      const td = document.createElement('td'); td.textContent = isi; tr.appendChild(td);
    });
    const aksi = document.createElement('td');
    const btn = document.createElement('button');
    btn.className = 'hapus'; btn.textContent = 'Hapus';
    aksi.appendChild(btn); tr.appendChild(aksi);
    tb.appendChild(tr);
  }
  $('#totalPelamar').text('Total pelamar: ' + pelamar.length);
}

// ===== Validasi formulir =====
function validasi(v) {
  const e = {};
  if (v.nama === '') e.nama = 'Nama wajib diisi.';
  else if (v.nama.length < 3) e.nama = 'Nama minimal 3 karakter.';
  else if (!/^[A-Za-z .'-]+$/.test(v.nama)) e.nama = 'Nama hanya boleh berisi huruf dan spasi.';

  if (v.email === '') e.email = 'Email wajib diisi.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Format email tidak valid, contoh: nama@email.com.';

  if (v.telepon === '') e.telepon = 'Nomor telepon wajib diisi.';
  else if (!/^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(v.telepon)) e.telepon = 'Nomor harus diawali 08/+628 dan berisi 10–13 digit.';

  if (v.posisi === '') e.posisi = 'Pilih lowongan yang ingin dilamar.';
  else if (sisaHari(cariLowongan(v.posisi).deadline) < 0) e.posisi = 'Pendaftaran lowongan ini sudah ditutup.';

  if (v.tanggal === '') e.tanggal = 'Tanggal siap mulai wajib diisi.';
  else if (sisaHari(v.tanggal) < 0) e.tanggal = 'Tanggal tidak boleh sebelum hari ini.';

  if (v.motivasi === '') e.motivasi = 'Alasan melamar wajib diisi.';
  else if (v.motivasi.length < 20) e.motivasi = 'Alasan minimal 20 karakter (sekarang ' + v.motivasi.length + ').';
  return e;
}

// ===== Event: submit formulir (addEventListener + preventDefault) =====
document.getElementById('formLamar').addEventListener('submit', function (ev) {
  ev.preventDefault();
  const v = {
    nama: document.getElementById('nama').value.trim(),
    email: document.getElementById('email').value.trim(),
    telepon: document.getElementById('telepon').value.trim().replace(/[\s-]/g, ''),
    posisi: document.getElementById('posisi').value,
    tanggal: document.getElementById('tanggal').value,
    motivasi: document.getElementById('motivasi').value.trim()
  };
  const err = validasi(v);

  // reset lalu tampilkan pesan kesalahan
  $('.err[data-for]').text(''); $('input,select,textarea').removeClass('bad');
  const kolom = Object.keys(err);
  if (kolom.length > 0) {
    kolom.forEach(function (k) {
      $('.err[data-for="' + k + '"]').text(err[k]);
      $('#' + k).addClass('bad');
    });
    $('#' + kolom[0]).focus();
    notif('Lamaran belum terkirim. Periksa ' + kolom.length + ' kolom yang salah.', true);
    return;
  }

  // cegah lamaran ganda (email + lowongan sama)
  const lw = cariLowongan(v.posisi);
  let ganda = false;
  for (let i = 0; i < pelamar.length; i++) {
    if (pelamar[i].email === v.email && pelamar[i].lowonganId == v.posisi) { ganda = true; break; }
  }
  if (ganda) {
    $('.err[data-for="email"]').text('Email ini sudah melamar lowongan yang sama.');
    notif('Lamaran ganda ditolak.', true);
    return;
  }

  pelamar.push({ id: Date.now(), nama: v.nama, email: v.email, telepon: v.telepon,
    lowonganId: v.posisi, lowongan: lw.posisi + ' – ' + lw.perusahaan, tanggal: v.tanggal, motivasi: v.motivasi });
  simpan(); renderPelamar();
  this.reset();
  notif('Lamaran untuk ' + lw.posisi + ' berhasil dikirim, ' + v.nama + '!');
});

// ===== Event jQuery =====
$(function () {
  muatData();
  renderPelamar();

  $('#muatUlang').click(muatData);                              // click
  $('#cari').keyup(tampilkanLowongan);                          // keyup
  $('#filterTipe').change(tampilkanLowongan);
  $('#menuBtn').click(function () { $('#nav').toggleClass('open'); });
  $('#nav a').click(function () { $('#nav').removeClass('open'); });

  // fokus pada kolom formulir
  $('input,select,textarea').focus(function () { $(this).addClass('focus'); })
                            .blur(function () { $(this).removeClass('focus'); });

  // elemen dinamis (kartu dibuat lewat JS) → .on() delegasi
  $('#daftarLowongan')
    .on('click', '.btn-detail', function () {
      const $d = $(this).closest('.card').find('.detail');
      $d.slideToggle(200);
      $(this).text($(this).text() === 'Lihat detail' ? 'Tutup detail' : 'Lihat detail');
    })
    .on('click', '.lamar', function () {
      $('#posisi').val($(this).closest('.card').data('id'));
      location.hash = '#daftar';
      $('#nama').focus();
    })
    .on('mouseenter', '.card', function () { $(this).addClass('hover'); })
    .on('mouseleave', '.card', function () { $(this).removeClass('hover'); });

  // hapus pelamar (baris tabel dibuat dinamis)
  $('#tbPelamar').on('click', '.hapus', function () {
    const $tr = $(this).closest('tr');
    const id = $tr.data('id');
    if (!window.confirm('Hapus data pelamar ini?')) return;
    pelamar = pelamar.filter(function (p) { return p.id != id; });
    simpan();
    $tr.fadeOut(200, function () { $(this).remove(); renderPelamar(); notif('Data pelamar dihapus.'); });
  });
});
