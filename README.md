# SkillPath — Intelligent Prerequisite Navigator

Students often know their target technology but need help identifying prerequisites, deciding what to study next and skipping familiar topics. SkillPath turns six curated curricula into personalized roadmaps.

## Run locally

From this directory, serve the static files with Python 3.

```sh
python3 -m http.server 3000
```

Open http://localhost:3000 in a modern browser. Use HTTP so the browser can load ES modules. No install, API keys, sign-in or database required. Stop the server with Ctrl+C.

1. Choose a path in the sidebar or use Change path.
2. Select Edit skills, check existing knowledge and save. Review any warnings about missing prerequisites.
3. Open an available node or Up next and choose Mark completed. The dashboard recalculates immediately. Open a completed node to undo it.
4. Follow arrows from prerequisite to dependent skill. Use List for a valid study order, including completed entries for reference. On narrow screens scroll the graph horizontally or use Fit width.
5. Progress compares the six paths. Each path saves separately in localStorage under skillpath-v1 for this browser and origin. If storage is unavailable, progress lasts only for the session.

## Architecture

- index.html and style.css provide the responsive dashboard and native dialog.
- curriculum.mjs defines six directed acyclic graphs. Each row gives a unique skill name, estimated hours and zero or more direct prerequisites. Estimates are illustrative. Path order determines storage keys.
- graph.mjs provides pure sort and plan functions shared by the UI and tests.
- app.mjs manages events, storage and SVG layout. Levels are longest distances from roots. The layout supports the supplied curricula with up to three nodes per level. Longer edges use side lanes and may share segments.
- graph.test.mjs uses only the built-in Node test runner and strict assertions.

## Planning rules and complexity

Kahn's algorithm builds outgoing lists and counts incoming edges. Unknown references fail immediately. A FIFO queue starts with all zero-degree skills in curriculum order. Each emitted skill reduces its children's counts. Children enter the queue at zero. If fewer than V skills are emitted, the graph contains a cycle. Time and auxiliary space are O(V + E) for V skills and E edges.

In that order, each skill merges its parents and their ancestor lists into a deduplicated prerequisite set. A declared skill stays completed even if it has a gap. The planner reports that gap and blocks unfinished descendants until every ancestor is known. Unknown declarations throw. The first available skill is the primary recommendation. All available skills can be studied now.

Ancestor merging takes O(V + E + Σ |ancestors(parent)|) time summed over edges, at most O(V + E + VE), with O(V² + E) worst-case space including stored lists. SVG construction takes O(V + E) after planning. Progress rounds the completed fraction to a whole percentage. Remaining hours sum all unfinished skills, including locked ones.

## Tests

Use Node.js 20 or newer. No packages required.

```sh
node --test graph.test.mjs
node --test
```

See TEST_REPORT.md for captured results. The optional development smoke script in work/check.py uses Python Playwright and system Chromium in the verification environment. The application and Node suite do not depend on them.
