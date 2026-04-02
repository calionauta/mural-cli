import chalk from 'chalk';
import fs from 'fs-extra';
import { MuralApi } from '../api/mural-api.js';
import { MuralCommands } from './mural-commands.js';

export class BulkCommands {
  private muralCmds: MuralCommands;

  constructor(private api: MuralApi) {
    this.muralCmds = new MuralCommands(api);
  }

  async createFromFile(options: { file: string }): Promise<void> {
    console.log(chalk.blue(`Reading mural definitions from: ${options.file}`));

    const data = await fs.readJson(options.file);
    
    if (!Array.isArray(data.murals)) {
      throw new Error('JSON file must contain a "murals" array');
    }

    const murals = data.murals;
    console.log(chalk.gray(`Found ${murals.length} murals to create\n`));

    let success = 0;
    let failed = 0;

    for (let i = 0; i < murals.length; i++) {
      const mural = murals[i];
      console.log(chalk.blue(`[${i + 1}/${murals.length}] Creating: ${mural.title}`));

      try {
        await this.muralCmds.create({
          title: mural.title,
          workspace: mural.workspaceId,
          room: mural.roomId,
          template: mural.templateId
        });
        success++;
      } catch (error) {
        console.log(chalk.red(`  ✗ Failed: ${(error as Error).message}`));
        failed++;
      }
    }

    console.log(chalk.green(`\n✓ Bulk creation complete: ${success} created, ${failed} failed`));
  }
}
