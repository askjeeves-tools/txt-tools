import { normalizeText } from "@askjeeves/processors-csv-json";
import type { ProcessorMap } from "@askjeeves/ui/scripts/tool-controller";

export const processors: ProcessorMap = {
	"txt-txt": normalizeText,
};
