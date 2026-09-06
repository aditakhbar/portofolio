// ============================================================================
// SATU-SATUNYA FILE YANG PERLU KAMU EDIT UNTUK MENGISI KONTEN PORTOFOLIO.
// Ganti semua teks placeholder (ditandai TODO) dengan data asli kamu.
// Semua komponen (Hero, About, Skills, Projects, dst.) membaca dari sini.
// ============================================================================

export const site = {
	// TODO: nama lengkap kamu
	name: 'Nama Lengkap Kamu',
	// TODO: gelar/peran profesional. Karena stack utama kamu Laravel & PHP, judul yang spesifik
	// ("Junior Laravel Developer") lebih menjual daripada "Web Developer" generik — recruiter yang
	// cari Laravel developer gampang cocokkan kamu. Ganti kalau nanti fokusnya berubah.
	role: 'Junior Laravel Developer',
	// TODO: satu kalimat tagline yang muncul di hero — tulis dengan gaya bicaramu sendiri.
	tagline: 'Lulusan SMK RPL yang terbiasa membangun aplikasi web dengan PHP dan Laravel dari nol sampai jalan.',
	// TODO: lokasi (opsional, boleh dikosongkan jadi '')
	location: 'Indonesia',
	// TODO: dipakai untuk <title>, meta description, dan Open Graph
	seo: {
		title: 'Nama Lengkap Kamu — Junior Laravel Developer',
		description: 'Portofolio Nama Lengkap Kamu, lulusan SMK RPL dengan fokus PHP & Laravel. Lihat proyek dan cara menghubungi.',
	},
} as const;

export const about = {
	// TODO: ganti dengan foto asli kamu, taruh file-nya di src/assets/ lalu import
	photo: null as string | null,
	paragraphs: [
		// TODO: ceritakan latar belakang kamu dengan bahasa sendiri (2-4 paragraf pendek).
		// Hindari kalimat generik ala company profile — ceritakan hal spesifik: kenapa mulai belajar coding,
		// proyek yang paling berkesan, atau hal kecil yang bikin kamu beda dari developer lain.
		'Ceritakan di sini bagaimana kamu mulai belajar coding — misalnya proyek pertama yang bikin ketagihan, atau masalah nyata yang akhirnya kamu selesaikan sendiri.',
		'Tambahkan satu-dua kalimat tentang cara kerja kamu sehari-hari: tools favorit, hal yang paling kamu perhatikan saat ngoding, atau apa yang sedang kamu pelajari sekarang.',
	],
	// TODO: fakta singkat yang ditampilkan sebagai list di sisi About.
	// Belum punya pengalaman kerja itu tidak masalah — tampilkan status & kesiapan kamu apa adanya,
	// jangan mengarang angka pengalaman/jumlah proyek yang tidak benar.
	facts: [
		{ label: 'Status', value: 'Fresh graduate SMK RPL' },
		{ label: 'Proyek dibuat', value: '3+' },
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
		items: ['Laravel', 'Blade'],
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

// TODO: ganti dengan proyek asli kamu — boleh tugas sekolah, proyek belajar mandiri, atau proyek
// iseng yang kamu selesaikan sendiri. Yang penting nyata dan bisa kamu jelaskan kalau ditanya saat interview.
export const projects: Project[] = [
	{
		title: 'Nama Proyek Satu',
		description:
			'Deskripsi singkat proyek: masalah yang diselesaikan, fitur utama (mis. CRUD, login, dashboard), dan apa yang kamu pelajari darinya.',
		tags: ['Laravel', 'PHP', 'MySQL'],
		demoUrl: 'https://contoh-demo.com',
		repoUrl: 'https://github.com/username/repo',
		featured: true,
	},
	{
		title: 'Nama Proyek Dua',
		description:
			'Deskripsi singkat proyek kedua. Jelaskan peran kamu dan bagian tersulit yang berhasil kamu selesaikan.',
		tags: ['Laravel', 'Blade', 'MySQL'],
		repoUrl: 'https://github.com/username/repo',
	},
	{
		title: 'Nama Proyek Tiga',
		description: 'Deskripsi singkat proyek ketiga, misalnya sistem sederhana pakai PHP native.',
		tags: ['PHP', 'MySQL'],
		demoUrl: 'https://contoh-demo.com',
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
		period: '2022 — 2025',
		title: 'SMK — Rekayasa Perangkat Lunak (RPL)',
		place: 'Nama SMK Kamu',
		description: 'Ceritakan mapel/keahlian yang paling kamu kuasai, tugas akhir/proyek kelas, atau nilai kejuruan.',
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
	// TODO: ganti dengan email asli kamu yang ingin ditampilkan publik
	email: 'email@kamu.com',
	// TODO: lengkapi/hapus tautan sosial sesuai kebutuhan
	socials: [
		{ label: 'GitHub', url: 'https://github.com/username', icon: 'github' },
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
