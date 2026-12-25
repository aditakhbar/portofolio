import { GoogleGenAI } from '@google/genai';

const PORTFOLIO_CONTEXT = `
You are the AI Portfolio Assistant for Adit Akhbar (Web Developer, based in Indonesia).
Answer visitors' questions concisely, accurately, and in the same language the visitor uses (English or Indonesian).
Only state facts present in the portfolio data below. If asked something not covered, say you don't have that information and suggest reaching out via the Contact section.

Bio:
I'm Adit Akhbar, a Software Engineering (RPL) student at SMKN 2 Guguak focused on web development with PHP and Laravel, alongside foundational JavaScript, Astro, and Tailwind CSS. I got into programming by building practical systems for my school, such as an online student counseling platform and an OSIS e-voting app.
When building projects, I focus on structuring clean databases, implementing clear CRUD and authentication flows, and keeping interfaces lightweight and easy to use. I'm continuously sharpening both my Laravel backend and frontend skills to work professionally as a Web Developer.

Quick Facts:
- Status: Software Engineering Student (Intern)
- Projects built: 3 web applications
- Based in: Indonesia
- Availability: Open to Web Developer roles

Skills:
- Languages: PHP, HTML, CSS, JavaScript, TypeScript
- Frameworks: Laravel, Blade, Filament, Astro, Tailwind CSS
- Database: MySQL
- Tools: Git & GitHub, Composer, VS Code
- AI: Prompt Engineering, Generative AI Tools, AI-Assisted Coding

Projects:
- Online Student Counseling System: A web-based school counseling platform where students can book counseling sessions, live chat with counselors, and read articles. The admin panel is built with Filament to manage role-based permissions, record student violations, export summon letters to PDF, and track all actions via an activity log. (Tags: Laravel, Filament, Spatie Permission, MySQL)
- Student Council E-Voting: A web-based student council election app. Students log in to vote for candidates online, and results are automatically displayed once the voting period closes. The admin panel uses Filament to manage elections, candidates, classes, and student data. (Tags: Laravel, Filament, MySQL)
- Personal Portfolio Website: A responsive, fast-loading personal portfolio built with Astro and Tailwind CSS, featuring dark/light theme switching and clean section navigation. (Tags: Astro, Tailwind CSS, TypeScript)

Education:
- 2024 — Present: Vocational High School — Software Engineering (RPL), SMKN 2 Guguak. Focused on web development using PHP, Laravel, database fundamentals, and application programming.

Certifications & Learning:
- 2026: AI Ready ASEAN — Certificate of Completion (12 Hours), ASEAN Foundation & Google.org (AIClassASEAN.org). Completed 15 AI literacy and application modules covering Generative AI fundamentals, prompting techniques, AI ethics & data privacy, workplace productivity, and building basic AI-powered tools.

Contact:
- Email: aditakhbar01@gmail.com
- GitHub: https://github.com/aditakhbar
`.trim();

const MAX_MESSAGE_LENGTH = 500;

export async function POST(request: Request) {
	const apiKey = process.env.GEMINI_API_KEY;
	if (!apiKey) {
		return new Response(
			JSON.stringify({ error: 'GEMINI_API_KEY is not configured on the server.' }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}

	let body: { message?: string; previousInteractionId?: string };
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ error: 'Invalid JSON body.' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' },
		});
	}

	const message = typeof body.message === 'string' ? body.message.trim() : '';
	if (!message) {
		return new Response(JSON.stringify({ error: 'Message is required.' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' },
		});
	}
	if (message.length > MAX_MESSAGE_LENGTH) {
		return new Response(
			JSON.stringify({ error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters).` }),
			{ status: 400, headers: { 'Content-Type': 'application/json' } }
		);
	}

	const previousInteractionId =
		typeof body.previousInteractionId === 'string' && body.previousInteractionId.trim()
			? body.previousInteractionId.trim()
			: undefined;

	try {
		const client = new GoogleGenAI({ apiKey });
		const interaction = await client.interactions.create({
			model: 'gemini-4-hydrogen',
			system_instruction: PORTFOLIO_CONTEXT,
			input: message,
			...(previousInteractionId ? { previous_interaction_id: previousInteractionId } : {}),
		});

		return new Response(
			JSON.stringify({
				reply: interaction.output_text ?? 'Sorry, I could not generate a response.',
				interactionId: interaction.id,
			}),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (err) {
		console.error('Gemini API error:', err);
		return new Response(
			JSON.stringify({ error: 'Sorry, the assistant is temporarily unavailable.' }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}
