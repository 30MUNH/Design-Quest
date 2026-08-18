---
name: codegraph
description: Precise code navigation and AST graph analysis using CodeGraph. Use when searching symbols, finding callers/callees, exploring architecture, analyzing change impact, or querying project relationships.
---

# CodeGraph Skill

CodeGraph provides precise code navigation and AST graph analysis for this project workspace.

## Project Setup
- CodeGraph index is maintained in `.codegraph/`.
- Run `npx @colbymchenry/codegraph init` if re-indexing is needed.

## CLI Usage

### 1. Search & Explore Codebase
- **Query symbols**: `npx @colbymchenry/codegraph query <symbol_name>`
- **Explore area**: `npx @colbymchenry/codegraph explore <topic_or_query>`
- **Inspect node**: `npx @colbymchenry/codegraph node <symbol_or_file>`

### 2. Call Hierarchy & Dependencies
- **Find Callers**: `npx @colbymchenry/codegraph callers <symbol>`
- **Find Callees**: `npx @colbymchenry/codegraph callees <symbol>`
- **Impact Analysis**: `npx @colbymchenry/codegraph impact <symbol>`
- **Affected Tests**: `npx @colbymchenry/codegraph affected <file_path>`

### 3. Index Management
- **Sync changes**: `npx @colbymchenry/codegraph sync`
- **Check status**: `npx @colbymchenry/codegraph status`
