// Copyright 2026 Michael F. Collins, III
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to 
// deal in the Software without restriction, including without limitation the 
// rights to use, copy, modify, merge, publish, distribute, sublicense, and/or 
// sell copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.

import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2, sandbox, kvCache } from "@emdash-cms/cloudflare";
import { formsPlugin } from "@emdash-cms/plugin-forms";
import webhookNotifier from "@emdash-cms/plugin-webhook-notifier";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";
import { cloudflareEmail } from "@emdash-cms/cloudflare/plugins";
import iubenda from "astro-iubenda";
import astroLlmsTxt from "@4hse/astro-llms-txt";
import sitemap from "@astrojs/sitemap";
import { popcase, popcaseIntegration } from "emdash-popcase";
import { codeblockPlugin, DEFAULT_LANGS } from "@plugdash/codeblock";

export default defineConfig({
	output: "server",
	site: "https://michaelfcollins3.dev",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		sitemap(),
		popcaseIntegration(),
		emdash({
			database: d1({ binding: "DB", session: "auto" }),
			storage: r2({ 
				binding: "MEDIA",
				publicUrl: "https://media.michaelfcollins3.dev",
			}),
			objectCache: kvCache({ binding: "CACHE"}),
			plugins: [
				formsPlugin(),
				cloudflareEmail({
					from: {
						email: "no-reply@michaelfcollins3.dev",
						name: "michaelfcollins3.dev",
					},
					replyTo: "mfcollins3@me.com",
					binding: "EMAIL",
				}),
				popcase(),
				codeblockPlugin({
					lineNumbers: true,
					langs: [...DEFAULT_LANGS, "csharp"],
				}),
			],
			sandboxed: [webhookNotifier],
			sandboxRunner: sandbox(),
			marketplace: "https://marketplace.emdashcms.com",
		}),
		iubenda({
			documentIds: [3855737],
			cookieFooter: {
				iubendaOptions: {
					siteId: 3855737,
					cookiePolicyId: 37453753,
				},
			}
		}),
		astroLlmsTxt({
			title: "Michael F. Collins, III",
			description: "Blog about software development, technology, and other topics of interest by Michael F. Collins, III",
			docSet: [
				{
					title: "Complete site",
					description: "The full website of Michael F. Collins, III",
					url: "/llms-full.txt",
				},
				{
					title: "Small site",
					description: "Index of key pages",
					url: "/llms-small.txt",
					onlyStructure: true,
				},
			],
			pageSeparator: "\n\n---\n\n",
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Inter",
			cssVariable: "--font-body",
			weights: [400, 500, 600, 700],
			fallbacks: ["sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "JetBrains Mono",
			cssVariable: "--font-mono",
			weights: [400, 500],
			fallbacks: ["monospace"],
		},
	],
	devToolbar: { enabled: false },
});
