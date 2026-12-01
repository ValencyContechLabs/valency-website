import type { APIRoute } from 'astro';
import vcard from '../../data/sivaram.vcf?raw';

// Serves /sivaram/sivaram.vcf with the vCard media type so phones offer
// "Add to contacts" instead of displaying plain text. vCard requires CRLF line ends.
const body = vcard.replace(/\r?\n/g, '\r\n');

export const GET: APIRoute = () =>
	new Response(body, {
		headers: {
			'Content-Type': 'text/vcard; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
			'X-Robots-Tag': 'noindex',
		},
	});
