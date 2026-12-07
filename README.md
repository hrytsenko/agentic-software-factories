# Agentic Software Factories

A lean guide for managers and staff engineers to adopting agentic software factories.

Published at [Agentic Software Factories](https://hrytsenko.github.io/agentic-software-factories/), with a [slide deck](https://hrytsenko.github.io/agentic-software-factories/deck/).

## Content

```text
src/content/docs/
  index.mdx       # home page
  <topic>.md      # topic page
src/assets/diagrams/
  <topic>.d2      # topic diagram specification
  <topic>.svg     # rendered diagram, shared by guide and deck
deck/
  index.md        # slides
```

## Develop

```sh
npm install
npm run guide               # run guide at http://localhost:4321/agentic-software-factories/
npm run deck                # run deck at http://localhost:8080/
npm run diagrams            # render diagrams
npm run build               # build the guide and deck
pre-commit install          # install hooks
pre-commit run --all-files  # run hooks
```
