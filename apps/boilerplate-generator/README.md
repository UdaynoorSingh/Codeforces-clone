# Boilerplate Generator (`apps/boilerplate-generator`)

Generates language starter code (`boilerplate/`) and full stdin/stdout runner wrappers (`boilerplate-full/`) for C++, JavaScript, and Rust from a problem's `Structure.md`.

## Usage

From `apps/boilerplate-generator`, point `GENERATOR_FILE_PATH` at a problem folder relative to `src/`:

```bash
GENERATOR_FILE_PATH=../../problems/two-sum npx ts-node src/index.ts
```

This reads `Structure.md` and writes `function.cpp`, `function.js`, and `function.rs` into both `boilerplate/` and `boilerplate-full/`.
