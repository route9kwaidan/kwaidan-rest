// Copyright © 2026 Route 9
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { TALES } from "./tales";

export default {
    fetch(request: Request): Response {
        // The API version is specified in the URL path.
        const path = new URL(request.url).pathname;
        if (path !== "/1/") {
            return new Response("Not Found\n", {
                status: 404,
            });
        }

        // Only GET requests are supported.
        if (request.method !== "GET") {
            return new Response("Method Not Allowed\n", {
                status: 405,
                headers: {
                    Allow: "GET",
                    "Content-Type": "text/plain; charset=utf-8",
                },
            });
        }

        // The dataset is guaranteed to be non-empty by build-time validation.
        const index = Math.floor(Math.random() * TALES.length);
        const tale = TALES[index];

        return Response.json(tale);
    },
};
