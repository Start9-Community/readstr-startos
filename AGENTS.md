# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Build from `./Dockerfile`, not `readstr/Dockerfile`.** It is upstream's with the Prisma CLI installed outside `/app`; a submodule bump re-diffs it against upstream's.
- **Default branch is `main`, not `master`.** The CI workflows name `main`; leave them.
