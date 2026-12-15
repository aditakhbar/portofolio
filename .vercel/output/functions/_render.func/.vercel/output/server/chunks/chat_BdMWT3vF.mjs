import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { GoogleGenAI } from "@google/genai";
// src/data/site.ts
var site = {
	name: "Adit Akhbar",
	role: "Web Developer",
	tagline: "Software Engineering student building clean, reliable web applications with PHP and Laravel from scratch.",
	location: "Indonesia",
	seo: {
		title: "Adit Akhbar — Web Developer",
		description: "Portfolio of Adit Akhbar, a Software Engineering student focused on PHP & Laravel. View projects and get in touch."
	}
};
var about = {
	photo: null,
	paragraphs: ["I'm Adit Akhbar, a Software Engineering (RPL) student at SMKN 2 Guguak focused on web development with PHP and Laravel. I got into programming by building practical systems for my school, such as an online student counseling platform and an OSIS e-voting app.", "When building projects, I focus on structuring clean databases, implementing clear CRUD and authentication flows, and keeping interfaces lightweight and easy to use. I'm continuously sharpening my Laravel backend and modern frontend skills to work professionally as a Web Developer."],
	facts: [
		{
			label: "Status",
			value: "Software Engineering Student (Intern)"
		},
		{
			label: "Projects built",
			value: "3 web applications"
		},
		{
			label: "Based in",
			value: "Indonesia"
		},
		{
			label: "Availability",
			value: "Open to Web Developer roles"
		}
	],
	resumeUrl: "/cv.pdf"
};
var skills = [
	{
		category: "Languages",
		items: [
			"PHP",
			"HTML",
			"CSS",
			"JavaScript",
			"TypeScript"
		]
	},
	{
		category: "Frameworks",
		items: [
			"Laravel",
			"Blade",
			"Filament",
			"Astro",
			"Tailwind CSS"
		]
	},
	{
		category: "Database",
		items: ["MySQL"]
	},
	{
		category: "Tools",
		items: [
			"Git & GitHub",
			"Composer",
			"VS Code"
		]
	},
	{
		category: "AI",
		items: [
			"Prompt Engineering",
			"Generative AI Tools",
			"AI-Assisted Coding"
		]
	}
];
var projects = [
	{
		title: "Online Student Counseling System",
		description: "A web-based school counseling platform where students can book counseling sessions, live chat with counselors, and read articles. The admin panel is built with Filament to manage role-based permissions, record student violations, export summon letters to PDF, and track all actions via an activity log.",
		tags: [
			"Laravel",
			"Filament",
			"Spatie Permission",
			"MySQL"
		],
		repoUrl: "https://github.com/aditakhbar/konseling",
		featured: true
	},
	{
		title: "Student Council E-Voting",
		description: "A web-based student council election app. Students log in to vote for candidates online, and results are automatically displayed once the voting period closes. The admin panel uses Filament to manage elections, candidates, classes, and student data.",
		tags: [
			"Laravel",
			"Filament",
			"MySQL"
		],
		repoUrl: "https://github.com/aditakhbar/evoting-osis"
	},
	{
		title: "Personal Portfolio Website",
		description: "A responsive, fast-loading personal portfolio built with Astro and Tailwind CSS, featuring dark/light theme switching and clean section navigation.",
		tags: [
			"Astro",
			"Tailwind CSS",
			"TypeScript"
		],
		repoUrl: "https://github.com/aditakhbar/portofolio"
	}
];
// src/pages/api/chat.ts
var chat_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var PORTFOLIO_CONTEXT = `
You are the AI Portfolio Assistant for ${site.name} (${site.role}, based in ${site.location}).
Answer visitors' questions concisely, accurately, and in the same language the visitor uses (English or Indonesian).
Only state facts present in the portfolio data below. If asked something not covered, say you don't have that information and suggest reaching out via the Contact section.

Bio:
${about.paragraphs.join("\n")}

Quick Facts:
${about.facts.map((f) => `- ${f.label}: ${f.value}`).join("\n")}

Skills:
${skills.map((s) => `- ${s.category}: ${s.items.join(", ")}`).join("\n")}

Projects:
${projects.map((p) => `- ${p.title}: ${p.description} (Tags: ${p.tags.join(", ")})`).join("\n")}
`.trim();
var POST = async ({ request }) => {
	const apiKey = process.env.GEMINI_API_KEY;
	if (!apiKey) return new Response(JSON.stringify({ error: "GEMINI_API_KEY is not configured on the server." }), {
		status: 500,
		headers: { "Content-Type": "application/json" }
	});
	let body;
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ error: "Invalid JSON body." }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
	}
	const message = body.message?.trim();
	if (!message) return new Response(JSON.stringify({ error: "Message is required." }), {
		status: 400,
		headers: { "Content-Type": "application/json" }
	});
	try {
		const interaction = await new GoogleGenAI({ apiKey }).interactions.create({
			model: "gemini-4-hydrogen",
			system_instruction: PORTFOLIO_CONTEXT,
			input: message,
			...body.previousInteractionId ? { previous_interaction_id: body.previousInteractionId } : {}
		});
		return new Response(JSON.stringify({
			reply: interaction.output_text ?? "Sorry, I could not generate a response.",
			interactionId: interaction.id
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		const msg = err instanceof Error ? err.message : "Failed to reach Gemini API.";
		return new Response(JSON.stringify({ error: msg }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
// \0virtual:astro:page:src/pages/api/chat@_@ts
var page = () => chat_exports;
export { page };
