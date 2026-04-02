import chalk from 'chalk';
import fs from 'fs-extra';
import path from 'path';
import os from 'os';

export class AuthCommand {
  async execute(options: {
    token?: string;
    setup?: boolean;
  }): Promise<void> {
    if (options.token) {
      // Save token to environment
      console.log(chalk.blue('Saving API token...'));
      
      // Add to shell config
      const shell = process.env.SHELL || '/bin/bash';
      const isZsh = shell.includes('zsh');
      const configFile = isZsh ? '.zshrc' : '.bashrc';
      const configPath = path.join(os.homedir(), configFile);
      
      const exportLine = `export MURAL_API_TOKEN="${options.token}"\n`;
      
      try {
        let content = '';
        if (await fs.pathExists(configPath)) {
          content = await fs.readFile(configPath, 'utf-8');
        }
        
        // Remove existing token line if present
        const lines = content.split('\n');
        const filtered = lines.filter(line => !line.includes('MURAL_API_TOKEN'));
        filtered.push(exportLine);
        
        await fs.writeFile(configPath, filtered.join('\n'));
        
        console.log(chalk.green('✓ Token saved to ' + configPath));
        console.log(chalk.yellow('Please restart your terminal or run:'));
        console.log(chalk.white(`  source ~/${configFile}`));
      } catch (error) {
        console.log(chalk.red('Failed to save token to config file'));
        console.log(chalk.yellow('Please manually add this to your shell config:'));
        console.log(chalk.white(exportLine));
      }
      
      return;
    }

    if (options.setup) {
      console.log(chalk.blue('=== Mural CLI Authentication Setup ===\n'));
      
      console.log(chalk.white('To use this CLI, you need a Mural API token.\n'));
      
      console.log(chalk.yellow('Steps to get your token:'));
      console.log(chalk.white('  1. Go to https://app.mural.co/me/apps'));
      console.log(chalk.white('  2. Click "Register your app"'));
      console.log(chalk.white('  3. Fill in the app details'));
      console.log(chalk.white('  4. Copy your OAuth token\n'));
      
      console.log(chalk.yellow('Alternatively, you can:'));
      console.log(chalk.white('  mural-cli auth --token YOUR_TOKEN\n'));
      
      console.log(chalk.gray('For more info, see: https://developers.mural.co/public/docs'));
      
      return;
    }

    // Check current auth status
    const token = process.env.MURAL_API_TOKEN;
    
    if (token) {
      console.log(chalk.green('✓ Authentication configured'));
      console.log(chalk.gray(`  Token: ${token.substring(0, 10)}...`));
    } else {
      console.log(chalk.red('✗ Not authenticated'));
      console.log(chalk.yellow('Run: mural-cli auth --setup'));
    }
  }
}
