import chalk from 'chalk';
import { MuralApi } from '../api/mural-api.js';
import { MuralCommands } from './mural-commands.js';

export class InteractiveMode {
  private muralCmds: MuralCommands;

  constructor(private api: MuralApi) {
    this.muralCmds = new MuralCommands(api);
  }

  async start(): Promise<void> {
    console.log(chalk.blue('=== Mural CLI - Interactive Mode ===\n'));
    console.log(chalk.gray('Type "help" for available commands or "exit" to quit\n'));

    // Simple interactive loop using stdin
    const stdin = process.stdin;
    const stdout = process.stdout;

    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');

    let input = '';

    stdout.write('mural> ');

    stdin.on('data', async (key: string) => {
      // Handle Ctrl+C
      if (key === '\u0003') {
        console.log(chalk.gray('\nGoodbye!'));
        process.exit(0);
      }

      // Handle Enter
      if (key === '\r' || key === '\n') {
        stdout.write('\n');
        
        const command = input.trim();
        
        if (command === 'exit' || command === 'quit') {
          console.log(chalk.gray('Goodbye!'));
          process.exit(0);
        }

        if (command === 'help') {
          this.showHelp();
        } else if (command === 'list') {
          try {
            await this.muralCmds.list({});
          } catch (error) {
            console.log(chalk.red(`Error: ${(error as Error).message}`));
          }
        } else if (command.startsWith('create ')) {
          const title = command.substring(7);
          if (title) {
            try {
              await this.muralCmds.create({ title });
            } catch (error) {
              console.log(chalk.red(`Error: ${(error as Error).message}`));
            }
          } else {
            console.log(chalk.yellow('Usage: create <title>'));
          }
        } else if (command) {
          console.log(chalk.yellow(`Unknown command: ${command}`));
        }

        input = '';
        stdout.write('mural> ');
        return;
      }

      // Handle backspace
      if (key === '\u007f') {
        if (input.length > 0) {
          input = input.slice(0, -1);
          stdout.write('\b \b');
        }
        return;
      }

      // Normal character
      input += key;
      stdout.write(key);
    });

    // Keep process alive
    await new Promise(() => {});
  }

  private showHelp(): void {
    console.log(chalk.blue('Available Commands:'));
    console.log(chalk.white('  list              - List all murals'));
    console.log(chalk.white('  create <title>    - Create a new mural'));
    console.log(chalk.white('  help              - Show this help'));
    console.log(chalk.white('  exit              - Exit interactive mode'));
    console.log('');
  }
}
