import { test } from "@playwright/test";
import { TXT_CONVERSION_CASES, runTxtConversionCase } from "./helpers";

for (const testCase of TXT_CONVERSION_CASES) {
	test(`converts ${testCase.id}`, async ({ page }) => {
		await page.goto("/");
		await runTxtConversionCase(page, testCase);
	});
}
