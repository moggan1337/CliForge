#!/usr/bin/env node
import { Command } from './src/index.js';
const cmd = new Command();
cmd.name('cliforge').version('1.0.0').description('Build CLIs').parse(process.argv);
