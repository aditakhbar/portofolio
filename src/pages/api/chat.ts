import type { APIRoute } from 'astro';
import { GoogleGenAI } from '@google/genai';
import { site, about, skills, projects } from '../../data/site';

export const prerender = false;

const PORTFOLIO_CONTEXT = `
You are the AI Portfolio Assistant for ${site.name} (${site.role}, based in ${site.location}).
Answer visitors' questions concisely, accurately, and in the same language the visitor uses (English or Indonesian).
Only state facts present in the portfolio data below. If asked something not covered, say you don't have that information and suggest reaching out via the Contact section.

Bio:
${about.paragraphs.join('\n')}

Quick Facts:
${about.facts.map((f) => `- ${f.label}: ${f.value}`).join('\n')}

Skills:
${skills.map((s) => `- ${s.category}: ${s.items.join(', ')}`).join('\n')}

Projects:
${projects.map((p) => `- ${p.title}: ${p.description} (Tags: ${p.tags.join(', ')})`).join('\n')}
`.trim();

export const POST: APIRoute = async ({ request }) => {
	const apiKey = import.meta.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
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

	const message = body.message?.trim();
	if (!message) {
		return new Response(JSON.stringify({ error: 'Message is required.' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' },
		});
	}

	try {
		const client = new GoogleGenAI({ apiKey });
		const interaction = await client.interactions.create({
			model: 'gemini-4-hydrogen',
			system_instruction: PORTFOLIO_CONTEXT,
			input: message,
			...(body.previousInteractionId
				? { previous_interaction_id: body.previousInteractionId }
				: {}),
		});

		return new Response(
			JSON.stringify({
				reply: interaction.output_text ?? 'Sorry, I could not generate a response.',
				interactionId: interaction.id,
			}),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (err) {
		const msg = err instanceof Error ? err.message : 'Failed to reach Gemini API.';
		return new Response(JSON.stringify({ error: msg }), {
			status: 500,
			headers: { 'Content-Type': 'application/json' },
		});
	}
};
