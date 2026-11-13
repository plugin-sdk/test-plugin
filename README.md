# Review demo repo

A tiny Node project for the ComputeSDK plugin review. Its one workflow,
`.computesdk/workflows/ci.yml`, runs on ComputeSDK Actions only (GitHub ignores
that folder). Dispatching it with `break_test: true` makes the test step fail
on purpose, so there is a failing run to inspect.
