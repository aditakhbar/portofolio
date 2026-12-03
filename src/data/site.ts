// ============================================================================
// SATU-SATUNYA FILE YANG PERLU KAMU EDIT UNTUK MENGISI KONTEN PORTOFOLIO.
// Ganti semua teks placeholder (ditandai TODO) dengan data asli kamu.
// Semua komponen (Hero, About, Skills, Projects, dst.) membaca dari sini.
// ============================================================================

export const site = {
	name: 'Adit Akhbar',
	// TODO: gelar/peran profesional. Karena stack utama kamu Laravel & PHP, judul yang spesifik
	// ("Junior Laravel Developer") lebih menjual daripada "Web Developer" generik — recruiter yang
	// cari Laravel developer gampang cocokkan kamu. Ganti kalau nanti fokusnya berubah.
	role: 'Web Developer',
	// TODO: satu kalimat tagline yang muncul di hero — tulis dengan gaya bicaramu sendiri.
	tagline: 'Lulusan SMK RPL yang terbiasa membangun aplikasi web dengan PHP dan Laravel dari nol sampai jalan.',
	// TODO: lokasi (opsional, boleh dikosongkan jadi '')
	location: 'Indonesia',
	// TODO: dipakai untuk <title>, meta description, dan Open Graph
	seo: {
		title: 'Adit Akhbar — Web Developer',
		description: 'Portofolio Adit Akhbar, lulusan SMK RPL dengan fokus PHP & Laravel. Lihat proyek dan cara menghubungi.',
	},
} as const;

export const about = {
	// TODO: ganti dengan foto asli kamu, taruh file-nya di src/assets/ lalu import
	photo: null as string | null,
	paragraphs: [
		'Saya Adit Akhbar, siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 2 Guguak yang fokus mendalami pengembangan web dengan PHP dan Laravel. Saya mulai tertarik dengan pemrograman saat mencoba membangun sistem untuk kebutuhan sekolah sendiri, seperti aplikasi konseling siswa dan e-voting OSIS.',
		'Dalam mengerjakan proyek, saya terbiasa merapikan struktur database, membuat alur CRUD dan autentikasi yang jelas, serta menjaga tampilan tetap ringan dan mudah digunakan. Saat ini saya terus mengasah kemampuan backend Laravel dan frontend modern untuk siap terjun ke dunia kerja maupun magang.',
	],
	// TODO: fakta singkat yang ditampilkan sebagai list di sisi About.
	// Belum punya pengalaman kerja itu tidak masalah — tampilkan status & kesiapan kamu apa adanya,
	// jangan mengarang angka pengalaman/jumlah proyek yang tidak benar.
	facts: [
		{ label: 'Status', value: 'Fresh graduate SMK RPL' },
		{ label: 'Proyek dibuat', value: '2 aplikasi Laravel' },
		{ label: 'Berbasis di', value: 'Indonesia' },
		{ label: 'Ketersediaan', value: 'Terbuka untuk magang & pekerjaan pertama' },
	],
	// TODO: link ke file CV/resume kamu (taruh di /public, misal /cv.pdf)
	resumeUrl: '/cv.pdf',
};

export type SkillGroup = {
	category: string;
	items: string[];
};

// TODO: sesuaikan lagi kalau ada yang kurang/lebih — ini disusun sesuai stack utama kamu: PHP & Laravel.
export const skills: SkillGroup[] = [
	{
		category: 'Bahasa Pemrograman',
		items: ['PHP', 'HTML', 'CSS', 'JavaScript'],
	},
	{
		category: 'Framework',
		items: ['Laravel', 'Blade', 'Filament'],
	},
	{
		category: 'Database',
		items: ['MySQL'],
	},
	{
		category: 'Tools',
		items: ['Git & GitHub', 'Composer', 'VS Code'],
	},
];

export type Project = {
	title: string;
	description: string;
	tags: string[];
	demoUrl?: string;
	repoUrl?: string;
	featured?: boolean;
};

// Diambil dari repo asli di github.com/fyntrastack — cek lagi deskripsinya, dan isi demoUrl
// kalau proyeknya sudah pernah di-hosting (mis. di hosting sekolah / Railway / Hostinger).
export const projects: Project[] = [
	{
		title: 'Sistem Bimbingan Konseling Online',
		description:
			'Platform BK sekolah berbasis web: siswa bisa mengajukan sesi konseling, live chat dengan konselor, dan membaca artikel. Sisi admin dibangun dengan Filament untuk mengatur hak akses per peran, mencatat pelanggaran, mencetak surat panggilan ke PDF, dan melacak seluruh aktivitas lewat activity log.',
		tags: ['Laravel', 'Filament', 'Spatie Permission', 'MySQL'],
		repoUrl: 'https://github.com/aditakhbar/konseling',
		featured: true,
	},
	{
		title: 'E-Voting OSIS',
		description:
			'Aplikasi pemilihan ketua OSIS berbasis web. Siswa login lalu memilih kandidat secara online, dan hasil suara otomatis tampil begitu masa pemilihan ditutup. Panel admin memakai Filament untuk mengelola data pemilihan, kandidat, kelas, dan siswa.',
		tags: ['Laravel', 'Filament', 'MySQL'],
		repoUrl: 'https://github.com/aditakhbar/evoting-osis',
	},
];

export type TimelineItem = {
	period: string;
	title: string;
	place: string;
	description: string;
};

// TODO: isi riwayat pendidikan kamu
export const education: TimelineItem[] = [
	{
		period: '2024 — Sekarang',
		title: 'SMK — Rekayasa Perangkat Lunak (RPL)',
		place: 'SMKN 2 Guguak',
		description: 'Fokus pada pengembangan web menggunakan PHP, Laravel, dan dasar-dasar basis data serta pemrograman aplikasi.',
	},
];

// Belum punya pengalaman kerja/PKL itu wajar untuk fresh graduate — bagian ini menggantikannya
// dengan bukti bahwa kamu aktif belajar sendiri: kursus online, sertifikat, bootcamp, atau workshop.
// TODO: isi dengan kursus/sertifikasi yang benar-benar kamu selesaikan (Dicoding, freeCodeCamp,
// YouTube course terstruktur, dsb). Kalau nanti sudah PKL atau kerja pertama, tambahkan array baru
// bernama `experience` dengan bentuk yang sama dan tampilkan di komponen Education.astro.
export const learning: TimelineItem[] = [
	{
		period: '2024',
		title: 'Nama Kursus/Sertifikasi',
		place: 'Nama Platform (mis. Dicoding, freeCodeCamp)',
		description: 'Materi yang dipelajari dan skill yang didapat dari kursus ini.',
	},
];

export type SocialLink = {
	label: string;
	url: string;
	icon: 'github' | 'linkedin' | 'instagram' | 'x' | 'email';
};

export const contact = {
	email: 'aditakhbar01@gmail.com',
	// TODO: lengkapi/hapus tautan sosial sesuai kebutuhan
	socials: [
		{ label: 'GitHub', url: 'https://github.com/aditakhbar', icon: 'github' },
		{ label: 'LinkedIn', url: 'https://linkedin.com/in/username', icon: 'linkedin' },
		{ label: 'Instagram', url: 'https://instagram.com/username', icon: 'instagram' },
	] satisfies SocialLink[],
};

export const nav = [
	{ label: 'Beranda', href: '#hero' },
	{ label: 'Tentang', href: '#about' },
	{ label: 'Skill', href: '#skills' },
	{ label: 'Proyek', href: '#projects' },
	{ label: 'Pendidikan', href: '#education' },
	{ label: 'Kontak', href: '#contact' },
];
