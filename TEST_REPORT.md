# SkillPath verification

Executed in /workspace using Node.js v24.22.3. The following logs are captured command output.

## Phase 1 — ordering regression

The baseline returned Object.keys(graph), preserving insertion order. The test supplied React before JavaScript with JavaScript required by React. Running `node --test graph.test.mjs` exited with status 1.

```text
✖ advanced topics must follow prerequisites (6.192475ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 118.693517

✖ failing tests:

test at graph.test.mjs:5:1
✖ advanced topics must follow prerequisites (6.192475ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  
    [
  +   'React',
      'JavaScript',
  -   'React'
    ]
  
      at TestContext.<anonymous> (file:///workspace/graph.test.mjs:6:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: [ 'React', 'JavaScript' ],
    expected: [ 'JavaScript', 'React' ],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }
```

## Phase 2 — same test after Kahn's algorithm

Ran `node --test graph.test.mjs` before adding further tests. The original assertion remained unchanged.

```text
✔ advanced topics must follow prerequisites (2.873127ms)
ℹ tests 1
ℹ suites 0
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 113.897779
```

## Phase 3 — final suite

Ran `node --test` after the dashboard changes.

```text
✔ advanced topics must follow prerequisites (2.21549ms)
✔ branching paths join only after both parents (0.579701ms)
✔ cycle in a disconnected branch (0.525199ms)
✔ unknown prerequisite (0.211127ms)
✔ unknown declared skill (0.35567ms)
✔ mastered prerequisites excluded from recommendations and hours (0.385285ms)
✔ completed roadmap (0.244931ms)
✔ inconsistent declarations cannot bypass indirect prerequisites (0.242126ms)
✔ Full Stack Development can be finished in order (1.469155ms)
✔ Machine Learning can be finished in order (0.587295ms)
✔ Docker and DevOps can be finished in order (0.492597ms)
✔ Data Structures and Algorithms can be finished in order (0.725335ms)
✔ React Development can be finished in order (0.765751ms)
✔ Backend Development can be finished in order (0.38796ms)
ℹ tests 14
ℹ suites 0
ℹ pass 14
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 94.76365
```

## Browser smoke check

Started `python -m http.server 3000` and ran `python work/check.py` in another shell. Output was `Browser smoke passed`.

Headless Chromium loaded the dashboard at 1360 × 900. The script marked HTML complete, reloaded and asserted one completed node. It checked the warning for declared React knowledge, saved, verified 12 list rows, opened all six graphs and exercised zoom and fit. At 375 × 810 it switched paths through the mobile menu, checked for page overflow and selected a path through the dialog. No page errors were recorded. Other browsers and physical devices were not tested.
