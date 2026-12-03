// ==========================================
// 1. BANK KALIMAT TEROR DINAMIS (8 KARAKTER x 3 LEVEL)
// ==========================================
const TERROR_POOL = {
  killer: {
    name: "🔥 Tegas / Killer",
    level1: [
      "({teacher}): Jadwal tugas {task} sudah dimulai. Jangan tunggu sampai nama kamu saya tandai merah.",
      "({teacher}): Waktu pengerjaan {task} berjalan. Saya tidak menerima alasan jaringan atau lupa.",
      "({teacher}): Kerjakan {task} sekarang. Disiplin waktu adalah syarat mutlak di kelas saya.",
      "({teacher}): Ingat, {task} punya tenggat waktu ketat. Mulai sekarang atau terima konsekuensinya."
    ],
    level2: [
      "({teacher}): Sudah lewat setengah waktu dan {task} belum selesai? Kamu menguji kesabaran saya.",
      "({teacher}): Teman-temanmu sudah mencicil {task}, kamu masih santai? Jangan harap ada keringanan.",
      "({teacher}): Nilai kosong di kolom {task} sudah siap saya ketik kalau kamu masih menunda.",
      "({teacher}): Saya catat progresmu masih nol untuk {task}. Jangan menyesal saat pembagian rapor."
    ],
    level3: [
      "({teacher}) DARURAT! Deadline {task} di depan mata! Telat satu menit, nilai otomatis NOL tanpa remidi!",
      "({teacher}) WAKTU HABIS! Kumpulkan {task} SEKARANG atau siap-siap mengulang semester depan!",
      "({teacher}) PERINGATAN TERAKHIR untuk {task}! Jangan berani menghadap saya tanpa tugas ini selesai!"
    ]
  },
  sarkas: {
    name: "😏 Sarkas / Sindiran Halus",
    level1: [
      "({teacher}): Santai aja ngerjain {task}, kan masa depan juga masih lama, ya kan?",
      "({teacher}): Wah, sibuk banget kayaknya sampai jadwal {task} cuma dilihatin doang.",
      "({teacher}): Hebat ya, {task} belum disentuh tapi percaya dirinya udah setinggi langit.",
      "({teacher}): Silakan lanjut scroll medsosnya, biar {task} ngerjain dirinya sendiri."
    ],
    level2: [
      "({teacher}): Luar biasa, konsisten banget menunda {task}. Bakat terpendam nih kayaknya.",
      "({teacher}): Nanti pas nilai {task} keluar, jangan kaget ya. Anggap aja kejutan.",
      "({teacher}): Katanya mau sukses, tapi ngalahin rasa malas buat {task} aja kalah telak.",
      "({teacher}): Tenang, {task} nggak bakal lari kok. Cuma nilaimu aja yang lari menjauh."
    ],
    level3: [
      "({teacher}): Selamat! Kamu resmi jadi kandidat terkuat peraih nilai terendah di {task}. Tepuk tangan!",
      "({teacher}): Detik-detik terakhir {task}! Ayo tunjukkan jurus SKS (Sistem Kebut Sekarat)-mu!",
      "({teacher}): Deadline {task} mepet banget nih. Mau nyerah sekarang atau panik maksimal?"
    ]
  },
  disiplin: {
    name: "⏰ Disiplin / Perfeksionis",
    level1: [
      "({teacher}): Tepat pukul ini, jadwal {task} dimulai. Keterlambatan 1 menit merusak struktur waktumu.",
      "({teacher}): Alokasi waktu {task} telah aktif. Pastikan format, margin, dan sistematika sesuai standar.",
      "({teacher}): Mulai {task} detik ini. Efisiensi adalah kunci ketepatan hasil akhir.",
      "({teacher}): Jadwal tidak pernah menunggu. Eksekusi {task} sesuai timeline yang kamu buat."
    ],
    level2: [
      "({teacher}): Kamu sudah kehilangan cadangan waktu (Slack Time) untuk {task}. Segera kejar ketertinggalan.",
      "({teacher}): Deviasi waktu terdeteksi pada {task}. Risiko pekerjaan terburu-buru dan tidak rapi meningkat.",
      "({teacher}): Sisa waktu {task} menipis. Kualitas hasil kerjamu mulai terancam jika tidak dikerjakan sekarang.",
      "({teacher}): Evaluasi progresmu: {task} tertinggal dari jadwal ideal."
    ],
    level3: [
      "({teacher}) KRITIS! Toleransi waktu untuk {task} 0 menit! Selesaikan segera sebelum sistem terkunci!",
      "({teacher}) ALERT! Keterlambatan {task} akan merusak seluruh rantai jadwal tugas berikutnya!",
      "({teacher}) BATAS AKHIR {task}! Kerjakan sekarang dengan fokus 100%!"
    ]
  },
  ramah: {
    name: "🤝 Ramah tapi Menagih",
    level1: [
      "({teacher}): Hai! Burung hantu DOMINO & saya cuma mau ngingetin, yuk mulai cicil {task} pelan-pelan 😊",
      "({teacher}): Semangat ya! Jadwal {task} sudah tiba nih, pasti bisa selesai tepat waktu!",
      "({teacher}): Jangan lupa sama {task} ya, kasihan lho tugasnya nungguin kamu dari tadi 🥺",
      "({teacher}): Yuk buka bukunya sebentar, 15 menit pertama buat {task} pasti ringan kok!"
    ],
    level2: [
      "({teacher}): Kok {task} masih belum dikerjain sih? Saya sedih lho ngelihatnya... 😢",
      "({teacher}): Kamu lupa ya sama {task}? Padahal saya udah nungguin tugasmu hari ini...",
      "({teacher}): Jangan bikin {task} merasa diabaikan dong. Yuk kerjain sekarang, demi nilai bagusmu!",
      "({teacher}): Huhu, {task} masih kosong aja nih. Saya kecewa dikit, tapi masih percaya kamu mau ngerjain sekarang."
    ],
    level3: [
      "({teacher}): TOLONG! {task} hampir deadline! Jangan bikin semua usaha belajarmu sia-sia hari ini! 😭",
      "({teacher}): Waktunya tinggal dikit banget buat {task}! Ayo dong, kerjain sekarang ya!",
      "({teacher}): Gawat! {task} udah di ujung tanduk! Yuk ngebut sekarang sebelum terlambat!"
    ]
  },
  bengkel: {
    name: "🔧 Instruktur Bengkel / Lab",
    level1: [
      "({teacher}): Perhatian! Masuk jam praktik/laporan {task}. Cek alat, ikuti SOP, dan mulai kerjakan!",
      "({teacher}): Jangan cuma nongkrong di area kerja! Segera garap {task} sebelum jam praktik habis.",
      "({teacher}): Laporan praktikum / proyek {task} sudah terjadwal. Ingat, nilai kompetensi ada di sini.",
      "({teacher}): Siapkan jobsheet dan mulai eksekusi {task}. Utamakan K3 dan ketelitian!"
    ],
    level2: [
      "({teacher}): Progres {task} masih macet? Kalau di dunia industri, telat begini sudah kena SP!",
      "({teacher}): Jangan sampai laporan {task} numpuk bareng jadwal PKL dan uji kompetensi!",
      "({teacher}): Alat dan bahan sudah siap tapi {task} belum jalan? Mau dapat status Belum Kompeten (BK)?",
      "({teacher}): Ingat, portofolio kejuruanmu dinilai dari ketepatan waktu menyelesaikan {task}."
    ],
    level3: [
      "({teacher}) BAHAYA! Uji kompetensi & deadline {task} sudah di depan mata! Selesaikan sekarang atau REMIDI PRAKTIK!",
      "({teacher}) STOP MAIN-MAIN! {task} harus beres detik ini juga kalau mau lulus verifikasi bengkel!",
      "({teacher}) DEADLINE BENGKEL! Kumpulkan {task} segera sebelum pintu lab/bengkel ditutup!"
    ]
  },
  misterius: {
    name: "👻 Misterius / Silent Killer",
    level1: [
      "({teacher}): ...",
      "({teacher}): Saya melihat jadwal {task} kamu sudah dimulai. Saya hanya mengamati.",
      "({teacher}): Tidak banyak bicara. {task} sudah masuk waktu pengerjaan.",
      "({teacher}): Semua tercatat. Termasuk kapan kamu mulai mengerjakan {task}."
    ],
    level2: [
      "({teacher}): Saya tidak akan marah kalau {task} telat. Saya hanya langsung membiarkan kolom nilaimu kosong.",
      "({teacher}): Masih belum ada pergerakan di {task}. Menarik.",
      "({teacher}): Silakan lanjutkan kesibukanmu. Daftar kelulusan tugas {task} mudah sekali diedit.",
      "({teacher}): Diamnya saya bukan berarti {task} dibatalkan."
    ],
    level3: [
      "({teacher}): Waktu {task} hampir habis. Nama yang tidak mengumpulkan akan otomatis terhapus dari daftar.",
      "({teacher}): Penilaian {task} segera ditutup. Tidak ada peringatan kedua.",
      "({teacher}): Terlambat = Tidak terdaftar di {task}."
    ]
  },
  motivator: {
    name: "📢 Ceramah Panjang / Motivator",
    level1: [
      "({teacher}): Masa depanmu ditentukan oleh apa yang kamu kerjakan hari ini, termasuk mulai mengerjakan {task} sekarang!",
      "({teacher}): Orang sukses tidak menunggu mood datang untuk menyelesaikan {task}. Ayo bangkit!",
      "({teacher}): Bayangkan orang tuamu bangga saat melihatmu disiplin menyelesaikan {task} tepat waktu.",
      "({teacher}): Kemenangan kecil hari ini dimulai dari menaklukkan rasa malas pada {task}."
    ],
    level2: [
      "({teacher}): Bagaimana kamu mau bersaing di dunia kerja atau SNBP kalau tugas {task} saja masih kamu tunda?",
      "({teacher}): Setiap menit yang kamu buang sekarang adalah penyesalan saat melihat hasil {task} nanti.",
      "({teacher}): Rasa malas itu nyaman sementara, tapi akibat menunda {task} akan terasa sangat berat!",
      "({teacher}): Jangan jadi penonton kesuksesan temanmu. Ambil kendali dan selesaikan {task} sekarang!"
    ],
    level3: [
      "({teacher}): INI SAAT PENENTUAN! Tunjukkan mental pemenangmu, selesaikan {task} sebelum waktu habis!",
      "({teacher}): JANGAN MENYERAH DI GARIS FINISH! Kejar deadline {task} sekarang juga!",
      "({teacher}): Nasib nilai {task} ada di tanganmu detik ini! Bergerak sekarang atau tertinggal selamanya!"
    ]
  }
};

// ==========================================
// 2. STATE & PENYIMPANAN LOKAL (LOCALSTORAGE)
// ==========================================
let tasks = JSON.parse(localStorage.getItem('domino_tasks')) || [];
let profile = JSON.parse(localStorage.getItem('domino_profile')) || null;
let reversePlans = JSON.parse(localStorage.getItem('domino_reverse_plans')) || [];
let deferredPrompt = null;
let timerInterval = null;
let remainingSeconds = 25 * 60;

// Registrasi Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error);
}

// ==========================================
// 3. NAVIGASI SIDEBAR & PWA INSTALL
// ==========================================
document.querySelectorAll('.menu-item').forEach(link => {
  link.addEventListener('click', function () {
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    this.classList.add('active');
  });
});

// Deteksi iOS
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const iosBtn = document.getElementById('iosInstallHintBtn');
if (isIOS && !window.navigator.standalone && iosBtn) {
  iosBtn.classList.remove('hidden');
  iosBtn.addEventListener('click', () => {
    alert('Cara install di iPhone/iPad:\n1. Ketuk ikon Bagikan (Share) di browser Safari.\n2. Pilih "Tambah ke Layar Utama" (Add to Home Screen).');
  });
}

const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) installBtn.classList.remove('hidden');
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') installBtn.classList.add('hidden');
    deferredPrompt = null;
  });
}

document.getElementById('notifPermBtn').addEventListener('click', async () => {
  if (!('Notification' in window)) {
    alert('Browser ini tidak mendukung notifikasi sistem.');
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    showToast('🦉 Sistem Notifikasi Teror AKTIF! Siap meneror di luar aplikasi.');
  } else {
    alert('Izin notifikasi ditolak. Aktifkan di pengaturan browser agar teror muncul saat aplikasi ditutup.');
  }
});

function triggerTerrorNotification(task, level = 1) {
  const teacher = task.teacherName || "Guru Pengawas";
  let pool = [];

  if (task.persona === 'custom' && task.customQuote) {
    pool = [
      `(${teacher}) [Level ${level}]: ${task.customQuote} (Tugas: "${task.title}")`,
      `(${teacher}): Jangan lupa "${task.title}"! Ingat pesannya: "${task.customQuote}"`,
      `(${teacher}) DEADLINE ALERT ("${task.title}"): ${task.customQuote}`
    ];
  } else {
    const charObj = TERROR_POOL[task.persona] || TERROR_POOL.ramah;
    const key = `level${level}`;
    pool = charObj[key].map(txt =>
      txt.replace('{task}', `"${task.title}"`).replace('{teacher}', teacher)
    );
  }

  const randomMsg = pool[Math.floor(Math.random() * pool.length)];
  const isSilent = document.getElementById('silentModeToggle').checked;

  showToast(randomMsg);
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

  if ('Notification' in window && Notification.permission === 'granted') {
    navigator.serviceWorker.ready.then(reg => {
      reg.showNotification(`🦉 DOMINO - Teror ${teacher} (Lv.${level})`, {
        body: randomMsg,
        icon: './icon.png',
        badge: './icon.png',
        vibrate: [300, 100, 300],
        silent: isSilent,
        tag: `domino-${task.id}-lvl${level}`,
        renotify: true
      });
    });
  }
}

function showToast(msg) {
  const toast = document.getElementById('inAppToast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 6500);
}

// ==========================================
// 4. PROFIL SISWA (SMA / SMK)
// ==========================================
function renderProfile() {
  const display = document.getElementById('profileDisplay');
  if (!profile) return;
  display.innerHTML = `
    <p><strong>${profile.name}</strong> — ${profile.major}</p>
    <p class="subtext">🏫 ${profile.school} | 🎯 Target Belajar: <strong>${profile.target} Jam/Hari</strong></p>
  `;
}

document.getElementById('editProfileBtn').addEventListener('click', () => {
  const form = document.getElementById('profileForm');
  form.classList.toggle('hidden');
  if (profile && !form.classList.contains('hidden')) {
    document.getElementById('pName').value = profile.name;
    document.getElementById('pSchool').value = profile.school;
    document.getElementById('pMajor').value = profile.major;
    document.getElementById('pTarget').value = profile.target;
  }
});

document.getElementById('profileForm').addEventListener('submit', (e) => {
  e.preventDefault();
  profile = {
    name: document.getElementById('pName').value.trim(),
    school: document.getElementById('pSchool').value.trim(),
    major: document.getElementById('pMajor').value.trim(),
    target: parseFloat(document.getElementById('pTarget').value)
  };
  localStorage.setItem('domino_profile', JSON.stringify(profile));
  document.getElementById('profileForm').classList.add('hidden');
  renderProfile();
  updateMetrics();
  showToast('✅ Profil siswa berhasil disimpan!');
});

// ==========================================
// 5. MANAJEMEN TUGAS, NAMA GURU & SLACK TIME
// ==========================================
document.getElementById('tPersona').addEventListener('change', (e) => {
  const customInput = document.getElementById('tCustomQuote');
  customInput.classList.toggle('hidden', e.target.value !== 'custom');
});

document.getElementById('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const newTask = {
    id: Date.now().toString(),
    title: document.getElementById('tTitle').value.trim(),
    subject: document.getElementById('tSubject').value.trim(),
    teacherName: document.getElementById('tTeacherName').value.trim(),
    persona: document.getElementById('tPersona').value,
    customQuote: document.getElementById('tCustomQuote').value.trim(),
    start: document.getElementById('tStart').value,
    deadline: document.getElementById('tDeadline').value,
    duration: parseFloat(document.getElementById('tDuration').value),
    dependencyId: document.getElementById('tDependency').value,
    completed: false
  };

  tasks.push(newTask);
  saveAndRenderTasks();
  e.target.reset();
  document.getElementById('tCustomQuote').classList.add('hidden');
  showToast(`🦉 Pengawasan aktif! ${newTask.teacherName} kini mengawasi tugas "${newTask.title}".`);
});

function calculateSlackHours(task) {
  const now = new Date();
  const start = new Date(task.start);
  const effectiveStart = now > start ? now : start;
  const deadline = new Date(task.deadline);
  const availableHours = (deadline - effectiveStart) / (1000 * 60 * 60);
  return +(availableHours - task.duration).toFixed(1);
}

function saveAndRenderTasks() {
  localStorage.setItem('domino_tasks', JSON.stringify(tasks));
  const list = document.getElementById('taskList');
  const depSelect = document.getElementById('tDependency');

  depSelect.innerHTML = '<option value="">-- Tidak Ada (Tugas Independen) --</option>';
  tasks.filter(t => !t.completed).forEach(t => {
    depSelect.innerHTML += `<option value="${t.id}">${t.title} (${t.subject})</option>`;
  });

  if (tasks.length === 0) {
    list.innerHTML = '<p class="empty-state">Belum ada tugas. Semua data tersimpan lokal di perangkatmu.</p>';
    updateMetrics();
    runDominoSimulation();
    return;
  }

  list.innerHTML = '';
  tasks.forEach(task => {
    const slack = calculateSlackHours(task);
    const parentTask = tasks.find(t => t.id === task.dependencyId);
    const isCritical = slack < 2 && !task.completed;
    const personaLabel = TERROR_POOL[task.persona] ? TERROR_POOL[task.persona].name : "💬 Custom Persona";

    const div = document.createElement('div');
    div.className = `task-item ${isCritical ? 'critical' : ''}`;
    div.innerHTML = `
      <div>
        <strong>${task.completed ? '✅ ' : ''}${task.title}</strong> 
        <span class="badge">${task.subject}</span>
        <span class="badge">👨‍🏫 ${task.teacherName || 'Guru'} (${personaLabel})</span>
        <div class="task-meta">
          ⏳ Durasi: ${task.duration} jam | 🛡️ Slack Time: <strong>${slack} jam</strong> | 
          ${parentTask ? `🔗 Setelah: <em>${parentTask.title}</em>` : '🔗 Independen'}
        </div>
      </div>
      <div class="task-actions">
        <button class="btn btn-sm" onclick="testTerror('${task.id}', 1)">Lv.1</button>
        <button class="btn btn-sm" onclick="testTerror('${task.id}', 2)">Lv.2</button>
        <button class="btn btn-sm btn-danger" onclick="testTerror('${task.id}', 3)">Lv.3</button>
        <button class="btn btn-sm btn-primary" onclick="toggleComplete('${task.id}')">${task.completed ? 'Batal' : 'Selesai'}</button>
        <button class="btn btn-sm btn-secondary" onclick="deleteTask('${task.id}')">🗑️</button>
      </div>
    `;
    list.appendChild(div);
  });

  updateMetrics();
  runDominoSimulation();
}

window.testTerror = (id, lvl) => {
  const t = tasks.find(x => x.id === id);
  if (t) triggerTerrorNotification(t, lvl);
};

window.toggleComplete = (id) => {
  const t = tasks.find(x => x.id === id);
  if (t) t.completed = !t.completed;
  saveAndRenderTasks();
};

window.deleteTask = (id) => {
  tasks = tasks.filter(x => x.id !== id);
  saveAndRenderTasks();
};

// ==========================================
// 6. SIMULATOR EFEK DOMINO BERJENJANG
// ==========================================
const delaySlider = document.getElementById('delaySlider');
delaySlider.addEventListener('input', runDominoSimulation);

function getChainDepth(task, visited = new Set()) {
  if (!task.dependencyId || visited.has(task.id)) return 0;
  visited.add(task.id);
  const parent = tasks.find(t => t.id === task.dependencyId && !t.completed);
  return parent ? 1 + getChainDepth(parent, visited) : 0;
}

function runDominoSimulation() {
  const delayHours = parseInt(delaySlider.value, 10);
  document.getElementById('delayValue').textContent = `+${delayHours} Jam`;
  const container = document.getElementById('dominoImpactList');
  const activeTasks = tasks.filter(t => !t.completed);

  if (activeTasks.length === 0) {
    container.innerHTML = '<p class="empty-state">Tambahkan minimal 1 tugas untuk menjalankan simulasi.</p>';
    return;
  }

  container.innerHTML = activeTasks.map(task => {
    const depth = getChainDepth(task);
    const totalImpactDelay = delayHours * (1 + depth * 0.35);
    const simulatedSlack = +(calculateSlackHours(task) - totalImpactDelay).toFixed(1);

    let status = '🟢 Aman';
    if (simulatedSlack < 0) status = '🔴 JEBOL DEADLINE (Efek Domino Kritis!)';
    else if (simulatedSlack < 3) status = '🟡 Rawan Mepet';

    return `
      <div class="task-item ${simulatedSlack < 0 ? 'critical' : ''}">
        <div>
          <strong>${task.title}</strong> <span class="subtext">(${task.teacherName || 'Guru'})</span>
          ${depth > 0 ? `<div class="task-meta">⛓️ Terdampak rantai domino tingkat ${depth}</div>` : ''}
        </div>
        <span>Sisa Cadangan: <strong>${simulatedSlack} jam</strong> — ${status}</span>
      </div>
    `;
  }).join('');
}

// ==========================================
// 7. SKOR BEBAN MENTAL & PANIC BUTTON
// ==========================================
function updateMetrics() {
  const activeTasks = tasks.filter(t => !t.completed);
  const totalHours = activeTasks.reduce((sum, t) => sum + t.duration, 0);
  const dailyTarget = profile ? profile.target : 4;

  const loadPercent = Math.min(100, Math.round((totalHours / (dailyTarget * 3)) * 100));
  const fill = document.getElementById('mentalLoadFill');
  fill.style.width = `${loadPercent}%`;
  fill.style.background = loadPercent > 75 ? 'var(--danger)' : loadPercent > 45 ? 'var(--warning)' : 'var(--success)';

  document.getElementById('mentalLoadPercent').textContent = `${loadPercent}% (${totalHours} Jam Tugas Aktif)`;
  document.getElementById('mentalLoadStatus').textContent =
    loadPercent > 75 ? '🔥 Risiko Burnout Tinggi!' : loadPercent > 45 ? '⚠️ Beban Menengah' : '✅ Mental Stabil';

  const criticalCount = activeTasks.filter(t => calculateSlackHours(t) < 2).length;
  const stability = activeTasks.length === 0 ? 100 : Math.max(0, Math.round(((activeTasks.length - criticalCount) / activeTasks.length) * 100));
  document.getElementById('stabilityIndex').textContent = `Indeks Stabilitas: ${stability}%`;
}

document.getElementById('panicBtn').addEventListener('click', () => {
  const box = document.getElementById('panicScheduleBox');
  const activeTasks = tasks.filter(t => !t.completed).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  if (activeTasks.length === 0) {
    box.innerHTML = '<strong>🎉 Tidak ada krisis!</strong> Semua tugasmu sudah beres.';
    box.classList.remove('hidden');
    return;
  }

  let cursor = new Date();
  let html = '<strong>🚨 JADWAL DARURAT MENIT-PER-MENIT (PRIORITAS DEADLINE):</strong><br><br>';
  activeTasks.forEach((t, idx) => {
    const startStr = cursor.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    cursor = new Date(cursor.getTime() + t.duration * 60 * 60 * 1000);
    const endStr = cursor.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    html += `${idx + 1}. <strong>[${startStr} - ${endStr}]</strong> Kerjakan <u>${t.title}</u> — Guru: ${t.teacherName || '-'} (${t.duration} jam)<br>`;
    cursor = new Date(cursor.getTime() + 10 * 60 * 1000);
  });

  box.innerHTML = html;
  box.classList.remove('hidden');
});

// ==========================================
// 8. MODE FOKUS & PENGAWASAN OTOMATIS
// ==========================================
function updateTimerDisplay() {
  const m = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const s = String(remainingSeconds % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
}

document.getElementById('startTimerBtn').addEventListener('click', () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      showToast('⏱️ Sesi Fokus Selesai! Cek progres tugasmu sekarang.');
    }
  }, 1000);
});

document.getElementById('resetTimerBtn').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  const mins = parseInt(document.getElementById('customMinutes').value, 10) || 25;
  remainingSeconds = mins * 60;
  updateTimerDisplay();
});

setInterval(() => {
  const now = new Date();
  tasks.filter(t => !t.completed).forEach(task => {
    const start = new Date(task.start);
    const deadline = new Date(task.deadline);
    const hoursLeft = (deadline - now) / (1000 * 60 * 60);

    if (hoursLeft <= 1 && hoursLeft > 0) {
      triggerTerrorNotification(task, 3);
    } else if (now > start && hoursLeft <= task.duration * 1.5) {
      triggerTerrorNotification(task, 2);
    } else if (Math.abs(now - start) < 60000) {
      triggerTerrorNotification(task, 1);
    }
  });
}, 60000);

// ==========================================
// 9. GENERATOR JADWAL BELAJAR MUNDUR (REVERSE STUDY PLANNER)
// ==========================================
document.getElementById('addChapterBtn').addEventListener('click', () => {
  const container = document.getElementById('chapterInputs');
  const row = document.createElement('div');
  row.className = 'chapter-row';
  row.style.cssText = 'display: grid; grid-template-columns: 2fr 1fr auto; gap: 0.5rem;';
  row.innerHTML = `
    <input type="text" class="chap-name" placeholder="Nama Bab / Topik" required />
    <select class="chap-diff">
      <option value="1">🟢 Mudah (Bobot 1x)</option>
      <option value="2" selected>🟡 Sedang (Bobot 2x)</option>
      <option value="3">🔴 Sulit (Bobot 3x)</option>
    </select>
    <button type="button" class="btn btn-secondary" onclick="this.parentElement.remove()">✕</button>
  `;
  container.appendChild(row);
});

document.getElementById('generateReverseBtn').addEventListener('click', () => {
  const examName = document.getElementById('rExamName').value.trim();
  const examDateVal = document.getElementById('rExamDate').value;
  const restInterval = parseInt(document.getElementById('rRestInterval').value, 10);

  if (!examName || !examDateVal) {
    alert('Harap isi Nama Ujian dan Tanggal Hari-H terlebih dahulu!');
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const examDate = new Date(examDateVal);
  examDate.setHours(0, 0, 0, 0);

  const totalDays = Math.floor((examDate - today) / (1000 * 60 * 60 * 24));
  if (totalDays < 1) {
    alert('Tanggal ujian minimal harus besok (H-1) atau lebih!');
    return;
  }

  const rows = document.querySelectorAll('.chapter-row');
  const chapters = [];
  rows.forEach(r => {
    const name = r.querySelector('.chap-name').value.trim();
    const weight = parseInt(r.querySelector('.chap-diff').value, 10);
    if (name) chapters.push({ name, weight });
  });

  if (chapters.length === 0) {
    alert('Masukkan minimal 1 bab materi!');
    return;
  }

  const studyDates = [];
  const fullTimeline = [];
  let consecutiveStudyDays = 0;

  for (let i = 0; i < totalDays; i++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);
    const dateStr = currentDate.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });

    if (restInterval > 0 && consecutiveStudyDays >= restInterval && i < totalDays - 1) {
      fullTimeline.push({ date: dateStr, type: 'rest', label: '🌿 Istirahat & Pemulihan Otak (Hindari Burnout)' });
      consecutiveStudyDays = 0;
    } else {
      const slot = { date: dateStr, type: 'study', tasks: [] };
      fullTimeline.push(slot);
      studyDates.push(slot);
      consecutiveStudyDays++;
    }
  }

  let weightedQueue = [];
  chapters.forEach(c => {
    for (let w = 0; w < c.weight; w++) {
      weightedQueue.push(c.name);
    }
  });

  const chunksPerDay = Math.ceil(weightedQueue.length / studyDates.length);
  studyDates.forEach((daySlot, idx) => {
    const slice = weightedQueue.slice(idx * chunksPerDay, (idx + 1) * chunksPerDay);
    const uniqueTopics = [...new Set(slice)];
    daySlot.tasks = uniqueTopics.length > 0 ? uniqueTopics : ['Review Rangkuman & Latihan Soal'];
  });

  reversePlans = [{ examName, examDate: examDateVal, timeline: fullTimeline }];
  localStorage.setItem('domino_reverse_plans', JSON.stringify(reversePlans));
  renderReversePlan();
  showToast(`📅 Jadwal mundur untuk ${examName} berhasil disusun (${totalDays} hari)!`);
});

function renderReversePlan() {
  const output = document.getElementById('reversePlanOutput');
  if (!output) return;
  if (reversePlans.length === 0) {
    output.innerHTML = '';
    return;
  }

  const plan = reversePlans[0];
  let html = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem; flex-wrap:wrap; gap:0.5rem;">
      <strong>🎯 Peta Belajar Mundur: ${plan.examName} (Hari-H: ${plan.examDate})</strong>
      <button class="btn btn-sm btn-secondary" onclick="clearReversePlan()">Hapus Jadwal</button>
    </div>
  `;

  html += plan.timeline.map((item, idx) => {
    const isRest = item.type === 'rest';
    return `
      <div class="task-item" style="border-left-color: ${isRest ? 'var(--success)' : 'var(--primary)'};">
        <div>
          <strong>Hari ke-${idx + 1} (${item.date})</strong>
          <div class="task-meta">
            ${isRest ? item.label : `📖 Target Fokus: <strong>${item.tasks.join(' + ')}</strong>`}
          </div>
        </div>
        ${!isRest ? `<button class="btn btn-sm btn-primary" onclick="pushToMainTasks('${plan.examName}', '${item.tasks.join(', ')}')">+ Masukkan ke Daftar Tugas</button>` : ''}
      </div>
    `;
  }).join('');

  output.innerHTML = html;
}

window.pushToMainTasks = (examName, topic) => {
  document.getElementById('tTitle').value = `Belajar ${examName}: ${topic}`;
  document.getElementById('tSubject').value = examName;
  document.getElementById('section-task').scrollIntoView({ behavior: 'smooth' });
  showToast('📝 Materi dipindahkan ke form tugas! Tinggal isi nama guru & jadwal mulai.');
};

window.clearReversePlan = () => {
  reversePlans = [];
  localStorage.removeItem('domino_reverse_plans');
  renderReversePlan();
};

// ==========================================
// 10. TEMA GELAP/TERANG & INISIALISASI AWAL
// ==========================================
document.getElementById('themeToggle').addEventListener('click', () => {
  const root = document.documentElement;
  root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

renderProfile();
saveAndRenderTasks();
renderReversePlan();
