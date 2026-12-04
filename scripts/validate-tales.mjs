// Copyright © 2026 Route 9
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { readFileSync } from "node:fs";

const tales = JSON.parse(
    readFileSync(new URL("../data/tales.json", import.meta.url), "utf8"),
);

if (!Array.isArray(tales) || tales.length === 0) {
    throw new Error("Invalid or empty tale dataset");
}

const fields = ["title", "region", "text", "source"];

for (const [index, tale] of tales.entries()) {
    if (tale === null || typeof tale !== "object" || Array.isArray(tale)) {
        throw new Error(`Invalid tale at index ${index}`);
    }

    for (const field of fields) {
        if (
            typeof tale[field] !== "string" ||
            tale[field].trim().length === 0
        ) {
            throw new Error(`Invalid field '${field}' in tale ${index}`);
        }
    }
}

console.log(`Validated ${tales.length} tales.`);
