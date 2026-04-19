# CliForge ⚔️

**Build Beautiful CLIs** - Subcommands, options, prompts, colors.

## Features

- **🎨 Colors** - Terminal colors
- **📋 Subcommands** - Git-like CLI structure
- **⚙️ Options** - Short and long flags
- **💬 Prompts** - Interactive input
- **📄 Auto Help** - Generated help text
- **🔄 Auto-complete** - Tab completion

## Installation

```bash
npm install cliforge
```

## Usage

```typescript
import { Command, Option, Argument } from 'cliforge';

new Command()
  .name('mycli')
  .version('1.0.0')
  .description('My awesome CLI')
  .command('build', async (args) => {
    console.log('Building...');
  })
  .command('deploy', async (args) => {
    const env = args.options.env || 'production';
    console.log(`Deploying to ${env}`);
  })
  .parse(process.argv);
```

## Options & Arguments

```typescript
new Command()
  .option('-p, --port <number>', 'Port to listen on', '3000')
  .option('-v, --verbose', 'Enable verbose logging')
  .argument('<file>', 'File to process')
  .argument('[dir]', 'Output directory', './output')
  .parse(process.argv);
```

## Interactive Prompts

```typescript
const name = await prompts.text('What is your name?');
const color = await prompts.select('Favorite color?', ['Red', 'Blue', 'Green']);
const confirm = await prompts.confirm('Continue?');
```

## Colors

```typescript
console.log(cli.green('✓ Success'));
console.log(cli.red('✗ Error'));
console.log(cli.yellow('⚠ Warning'));
console.log(cli.blue('ℹ Info'));
```

## Help Output

```bash
$ mycli --help

Usage: mycli <command>

Options:
  -v, --verbose    Enable verbose logging
  -h, --help       Show help

Commands:
  build            Build the project
  deploy           Deploy to server
  init             Initialize project
```

## License

MIT
