# CliForge

Build beautiful CLIs with subcommands, options, arguments, prompts.

## Features
- Chainable API
- Auto-generated help
- Interactive prompts
- Color output
- Auto-completion

## Example
```typescript
new Command()
  .name('mycli')
  .version('1.0.0')
  .command('build', async (args) => { /* ... */ })
  .parse(process.argv);
```
