// Copyright © 2026 Route 9
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import tales from "../data/tales.json";

export interface Tale {
    readonly title: string;
    readonly region: string;
    readonly text: string;
    readonly source: string;
}

function tale(
    title: string,
    region: string,
    text: string,
    source: string,
): Tale {
    return { title, region, text, source };
}

export const TALES: readonly Tale[] = tales;
