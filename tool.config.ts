import { createToolConfig } from "@askjeeves/conversion-core";
import { SEO_BRAND_TITLE, SEO_DESCRIPTION } from "./src/seo";

export const toolConfig = createToolConfig({
	id: "txt-tools",
	title: SEO_BRAND_TITLE,
	tagline: SEO_DESCRIPTION,
	sourceFormat: "txt",
	allowsMultiple: false,
	minFiles: 1,
	conversions: [
		{
			id: "txt-txt",
			source: "txt",
			target: "txt",
			label: "Normalize line endings",
			enabled: true,
			options: "none",
		},
	],
});
