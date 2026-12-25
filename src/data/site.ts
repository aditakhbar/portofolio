// ============================================================================
// SATU-SATUNYA FILE YANG PERLU KAMU EDIT UNTUK MENGISI KONTEN PORTOFOLIO.
// Ganti semua teks placeholder (ditandai TODO) dengan data asli kamu.
// Semua komponen (Hero, About, Skills, Projects, dst.) membaca dari sini.
// ============================================================================

export const site = {
	name: 'Adit Akhbar',
	role: 'Web Developer',
	tagline: 'Software Engineering student building clean, reliable web applications with PHP, Laravel, and modern web tools like JavaScript, Astro, and Tailwind CSS.',
	location: 'Indonesia',
	seo: {
		title: 'Adit Akhbar — Web Developer',
		description: 'Portfolio of Adit Akhbar, a Software Engineering student focused on PHP, Laravel, and modern web development with JavaScript, Astro, and Tailwind CSS.',
	},
} as const;

export const about = {
	photo: null as string | null,
	paragraphs: [
		"I'm Adit Akhbar, a Software Engineering (RPL) student at SMKN 2 Guguak focused on web development with PHP and Laravel, alongside foundational JavaScript, Astro, and Tailwind CSS. I got into programming by building practical systems for my school, such as an online student counseling platform and an OSIS e-voting app.",
		"When building projects, I focus on structuring clean databases, implementing clear CRUD and authentication flows, and keeping interfaces lightweight and easy to use. I'm continuously sharpening both my Laravel backend and frontend skills to work professionally as a Web Developer.",
	],
	facts: [
		{ label: 'Status', value: 'Software Engineering Student (Intern)' },
		{ label: 'Projects built', value: '3 web applications' },
		{ label: 'Based in', value: 'Indonesia' },
		{ label: 'Availability', value: 'Open to Web Developer roles' },
	],
	resumeUrl: '/cv.pdf',
};

export type SkillGroup = {
	category: string;
	items: string[];
};

export const skills: SkillGroup[] = [
	{
		category: 'Languages',
		items: ['PHP', 'HTML', 'CSS', 'JavaScript', 'TypeScript'],
	},
	{
		category: 'Frameworks',
		items: ['Laravel', 'Blade', 'Filament', 'Astro', 'Tailwind CSS'],
	},
	{
		category: 'Database',
		items: ['MySQL'],
	},
	{
		category: 'Tools',
		items: ['Git & GitHub', 'Composer', 'VS Code'],
	},
	{
		category: 'AI',
		items: ['Prompt Engineering', 'Generative AI Tools', 'AI-Assisted Coding'],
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

export const projects: Project[] = [
	{
		title: 'Online Student Counseling System',
		description:
			'A web-based school counseling platform where students can book counseling sessions, live chat with counselors, and read articles. The admin panel is built with Filament to manage role-based permissions, record student violations, export summon letters to PDF, and track all actions via an activity log.',
		tags: ['Laravel', 'Filament', 'Spatie Permission', 'MySQL'],
		repoUrl: 'https://github.com/aditakhbar/konseling',
		featured: true,
	},
	{
		title: 'Student Council E-Voting',
		description:
			'A web-based student council election app. Students log in to vote for candidates online, and results are automatically displayed once the voting period closes. The admin panel uses Filament to manage elections, candidates, classes, and student data.',
		tags: ['Laravel', 'Filament', 'MySQL'],
		repoUrl: 'https://github.com/aditakhbar/evoting-osis',
	},
	{
		title: 'Personal Portfolio Website',
		description:
			'A responsive, fast-loading personal portfolio built with Astro and Tailwind CSS, featuring dark/light theme switching and clean section navigation.',
		tags: ['Astro', 'Tailwind CSS', 'TypeScript'],
		repoUrl: 'https://github.com/aditakhbar/portofolio',
	},
];

export type TimelineItem = {
	period: string;
	title: string;
	place: string;
	description: string;
	image?: string;
};

export const education: TimelineItem[] = [
	{
		period: '2024 — Present',
		title: 'Vocational High School — Software Engineering (RPL)',
		place: 'SMKN 2 Guguak',
		description: 'Focused on web development using PHP, Laravel, database fundamentals, and application programming.',
	},
];

export const learning: TimelineItem[] = [
	{
		period: '2026',
		title: 'AI Ready ASEAN — Certificate of Completion (12 Hours)',
		place: 'ASEAN Foundation & Google.org (AIClassASEAN.org)',
		description: 'Completed 15 AI literacy and application modules for the Educators track, covering Generative AI fundamentals, prompting techniques, AI ethics & data privacy, workplace productivity, and building basic AI-powered tools.',
	},
];

export type SocialLink = {
	label: string;
	url: string;
	icon: 'github' | 'linkedin' | 'instagram' | 'x' | 'email';
};

export const contact = {
	email: 'aditakhbar01@gmail.com',
	socials: [
		{ label: 'GitHub', url: 'https://github.com/aditakhbar', icon: 'github' },
	] satisfies SocialLink[],
};

export const nav = [
	{ label: 'Home', href: '#hero' },
	{ label: 'About', href: '#about' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Education', href: '#education' },
	{ label: 'Contact', href: '#contact' },
];
