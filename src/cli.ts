#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { MuralApi } from './api/mural-api.js';
import { MuralCommands } from './commands/mural-commands.js';
import { WidgetCommands } from './commands/widget-commands.js';
import { TemplateCommands } from './commands/template-commands.js';
import { ExportCommands } from './commands/export-commands.js';
import { validateEnv } from './utils/validate-env.js';

const VERSION = '1.0.0';
const program = new Command();

program
  .name('mural-cli')
  .description('Create, manage, and automate Mural.co collaborative whiteboards via CLI')
  .version(VERSION)
  .option('-v, --verbose', 'Enable verbose logging')
  .hook('preAction', async (thisCommand) => {
    const options = thisCommand.opts();
    if (options.verbose) {
      process.env.VERBOSE = 'true';
    }
  });

// Initialize API client
const api = new MuralApi();
const muralCmds = new MuralCommands(api);
const widgetCmds = new WidgetCommands(api);
const templateCmds = new TemplateCommands(api);
const exportCmds = new ExportCommands(api);

// Mural management commands
program
  .command('create')
  .description('Create a new mural from scratch or template')
  .requiredOption('-t, --title <title>', 'Mural title')
  .option('-w, --workspace <id>', 'Workspace ID')
  .option('-r, --room <id>', 'Room ID')
  .option('--template <id>', 'Template ID to use')
  .option('-o, --output <file>', 'Output file for mural data')
  .action(async (options) => {
    try {
      validateEnv();
      await muralCmds.create(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('list')
  .alias('ls')
  .description('List all murals in workspace')
  .option('-w, --workspace <id>', 'Workspace ID')
  .option('-r, --room <id>', 'Room ID (optional)')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      validateEnv();
      await muralCmds.list(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('get')
  .description('Get mural details')
  .requiredOption('-i, --id <id>', 'Mural ID')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      validateEnv();
      await muralCmds.get(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('delete')
  .alias('rm')
  .description('Delete a mural')
  .requiredOption('-i, --id <id>', 'Mural ID')
  .option('-f, --force', 'Force deletion without confirmation')
  .action(async (options) => {
    try {
      validateEnv();
      await muralCmds.delete(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('duplicate')
  .description('Duplicate an existing mural')
  .requiredOption('-i, --id <id>', 'Source mural ID')
  .option('-t, --title <title>', 'New mural title')
  .option('-o, --output <file>', 'Output file')
  .action(async (options) => {
    try {
      validateEnv();
      await muralCmds.duplicate(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Widget commands
program
  .command('widget:add')
  .description('Add a widget to a mural')
  .requiredOption('-m, --mural <id>', 'Mural ID')
  .requiredOption('-t, --type <type>', 'Widget type (sticky_note, text, shape, image)')
  .option('--text <text>', 'Text content')
  .option('--x <x>', 'X position', '0')
  .option('--y <y>', 'Y position', '0')
  .option('--width <width>', 'Width', '200')
  .option('--height <height>', 'Height', '100')
  .option('--color <color>', 'Background color')
  .action(async (options) => {
    try {
      validateEnv();
      await widgetCmds.add(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('widget:list')
  .description('List all widgets in a mural')
  .requiredOption('-m, --mural <id>', 'Mural ID')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      validateEnv();
      await widgetCmds.list(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('widget:delete')
  .description('Delete a widget from a mural')
  .requiredOption('-m, --mural <id>', 'Mural ID')
  .requiredOption('-w, --widget <id>', 'Widget ID')
  .action(async (options) => {
    try {
      validateEnv();
      await widgetCmds.delete(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Template commands
program
  .command('template:list')
  .alias('templates')
  .description('List available templates')
  .option('-w, --workspace <id>', 'Workspace ID')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    try {
      validateEnv();
      await templateCmds.list(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program
  .command('template:create')
  .description('Create a custom template from a mural')
  .requiredOption('-m, --mural <id>', 'Source mural ID')
  .requiredOption('-t, --title <title>', 'Template title')
  .action(async (options) => {
    try {
      validateEnv();
      await templateCmds.create(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Export commands
program
  .command('export')
  .description('Export mural to file (PNG, PDF, SVG)')
  .requiredOption('-i, --id <id>', 'Mural ID')
  .requiredOption('-f, --format <format>', 'Export format (png, pdf, svg)')
  .option('-o, --output <file>', 'Output file path')
  .action(async (options) => {
    try {
      validateEnv();
      await exportCmds.exportMural(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Convert from ASCII/Excalidraw
program
  .command('convert')
  .description('Convert ASCII art or Excalidraw JSON to Mural')
  .requiredOption('-i, --input <file>', 'Input file (ASCII or Excalidraw JSON)')
  .requiredOption('-t, --title <title>', 'Mural title')
  .option('-w, --workspace <id>', 'Workspace ID')
  .option('-r, --room <id>', 'Room ID')
  .option('--type <type>', 'Input type (ascii, excalidraw)', 'excalidraw')
  .action(async (options) => {
    try {
      validateEnv();
      const { ConvertCommand } = await import('./commands/convert-command.js');
      const convertCmd = new ConvertCommand(api);
      await convertCmd.execute(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Bulk operations
program
  .command('bulk:create')
  .description('Create multiple murals from a JSON file')
  .requiredOption('-f, --file <file>', 'JSON file with mural definitions')
  .action(async (options) => {
    try {
      validateEnv();
      const { BulkCommands } = await import('./commands/bulk-commands.js');
      const bulkCmds = new BulkCommands(api);
      await bulkCmds.createFromFile(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Authentication
program
  .command('auth')
  .description('Authenticate with Mural API')
  .option('--token <token>', 'API Token')
  .option('--setup', 'Interactive setup')
  .action(async (options) => {
    try {
      const { AuthCommand } = await import('./commands/auth-command.js');
      const authCmd = new AuthCommand();
      await authCmd.execute(options);
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

// Interactive mode
program
  .command('interactive')
  .alias('i')
  .description('Start interactive mode')
  .action(async () => {
    try {
      validateEnv();
      const { InteractiveMode } = await import('./commands/interactive-mode.js');
      const interactive = new InteractiveMode(api);
      await interactive.start();
    } catch (error) {
      console.error(chalk.red(`Error: ${(error as Error).message}`));
      process.exit(1);
    }
  });

program.parse();
