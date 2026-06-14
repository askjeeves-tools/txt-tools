import { createToolConfig } from "@askjeeves/conversion-core";

export const toolConfig = createToolConfig({
	id: "txt-tools",
	title: "Text Converter",
	tagline: "Normalize text files in your browser. Nothing leaves your device.",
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
