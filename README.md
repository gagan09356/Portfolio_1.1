# Gagan Sharma

A personal site for Gagan Sharma, a Java backend developer in Ireland. It reads like an editor: a workbench of public repositories, a stack you can filter, a command palette, and a terminal that opens the same projects.

The copy comes from the public GitHub profile [gagan09356](https://github.com/gagan09356). Recently pushed repositories are loaded from the GitHub API when it answers, and the page falls back to the curated list when it does not.

## Use it

- Browse the workbench, or filter it from the stack.
- Press `⌘K` or `Ctrl+K` and jump to a section or a repository.
- Open the terminal and try `help`, `ls`, `open auth`, `cat cover-letter`, `theme`.

## Run it locally

```bash
npm install
npm run dev
```

The dev server listens on port 4317. `npm run build` produces the production build, and `npm start` serves it.

## Tests

```bash
node --experimental-strip-types --test src/lib/terminal.test.ts
```
