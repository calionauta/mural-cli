import chalk from 'chalk';
import { MuralApi } from '../api/mural-api.js';
import { saveToFile } from '../utils/file-utils.js';
import { formatTable } from '../utils/format-utils.js';

export class MuralCommands {
  constructor(private api: MuralApi) {}

  async create(options: {
    title: string;
    workspace?: string;
    room?: string;
    template?: string;
    output?: string;
  }): Promise<void> {
    console.log(chalk.blue(`Creating mural: ${options.title}`));

    // Get workspace if not provided
    let workspaceId = options.workspace;
    if (!workspaceId) {
      const workspaces = await this.api.getWorkspaces();
      if (workspaces.length === 0) {
        throw new Error('No workspaces found. Please create a workspace first.');
      }
      if (workspaces.length === 1) {
        workspaceId = workspaces[0].id;
        console.log(chalk.gray(`Using workspace: ${workspaces[0].name}`));
      } else {
        console.log(chalk.yellow('Available workspaces:'));
        workspaces.forEach((w, i) => {
          console.log(`  ${i + 1}. ${w.name} (${w.id})`);
        });
        console.log(chalk.yellow('Please specify workspace with -w or --workspace'));
        throw new Error('Multiple workspaces found. Please specify one.');
      }
    }

    // Create mural
    if (!workspaceId) {
      throw new Error('Workspace ID is required');
    }
    
    const mural = await this.api.createMural({
      title: options.title,
      workspaceId,
      roomId: options.room,
      templateId: options.template
    });

    console.log(chalk.green('✓ Mural created successfully!'));
    console.log(chalk.white(`  ID: ${mural.id}`));
    console.log(chalk.white(`  Title: ${mural.title}`));
    console.log(chalk.white(`  URL: ${mural.url || mural.links?.self || 'N/A'}`));

    if (options.output) {
      await saveToFile(options.output, mural);
      console.log(chalk.gray(`  Data saved to: ${options.output}`));
    }
  }

  async list(options: {
    workspace?: string;
    room?: string;
    json?: boolean;
  }): Promise<void> {
    // Get workspace
    let workspaceId = options.workspace;
    if (!workspaceId) {
      const workspaces = await this.api.getWorkspaces();
      if (workspaces.length === 0) {
        throw new Error('No workspaces found.');
      }
      workspaceId = workspaces[0].id;
    }

    if (!workspaceId) {
      throw new Error('Workspace ID is required');
    }

    // Get murals
    const murals = await this.api.getMurals(workspaceId, options.room);

    if (murals.length === 0) {
      console.log(chalk.yellow('No murals found.'));
      return;
    }

    if (options.json) {
      console.log(JSON.stringify(murals, null, 2));
      return;
    }

    // Format as table
    const rows = murals.map((m: any) => ({
      ID: m.id.substring(0, 8) + '...',
      Title: m.title,
      Updated: new Date(m.updatedOn || m.createdOn).toLocaleDateString()
    }));

    console.log(formatTable(rows));
    console.log(chalk.gray(`\nTotal: ${murals.length} murals`));
  }

  async get(options: {
    id: string;
    json?: boolean;
  }): Promise<void> {
    const mural = await this.api.getMural(options.id);

    if (options.json) {
      console.log(JSON.stringify(mural, null, 2));
      return;
    }

    console.log(chalk.blue('Mural Details'));
    console.log(chalk.white(`  ID: ${mural.id}`));
    console.log(chalk.white(`  Title: ${mural.title}`));
    console.log(chalk.white(`  Created: ${new Date(mural.createdOn).toLocaleString()}`));
    console.log(chalk.white(`  Updated: ${new Date(mural.updatedOn).toLocaleString()}`));
    
    if (mural.url || mural.links?.self) {
      console.log(chalk.white(`  URL: ${mural.url || mural.links?.self}`));
    }
    
    if (mural.workspaceId) {
      console.log(chalk.white(`  Workspace ID: ${mural.workspaceId}`));
    }
    
    if (mural.roomId) {
      console.log(chalk.white(`  Room ID: ${mural.roomId}`));
    }
  }

  async delete(options: {
    id: string;
    force?: boolean;
  }): Promise<void> {
    // Get mural info first
    const mural = await this.api.getMural(options.id);

    if (!options.force) {
      console.log(chalk.yellow(`You are about to delete: ${mural.title}`));
      console.log(chalk.yellow('This action cannot be undone.'));
      
      // In a real implementation, we'd use inquirer here
      // For now, require --force flag
      console.log(chalk.red('Use --force to confirm deletion'));
      throw new Error('Deletion requires --force flag');
    }

    console.log(chalk.blue(`Deleting mural: ${mural.title}`));
    await this.api.deleteMural(options.id);
    console.log(chalk.green('✓ Mural deleted successfully'));
  }

  async duplicate(options: {
    id: string;
    title?: string;
    output?: string;
  }): Promise<void> {
    // Get source mural info
    const source = await this.api.getMural(options.id);
    const newTitle = options.title || `${source.title} (Copy)`;

    console.log(chalk.blue(`Duplicating: ${source.title}`));
    console.log(chalk.gray(`New title: ${newTitle}`));

    const mural = await this.api.duplicateMural(options.id, newTitle);

    console.log(chalk.green('✓ Mural duplicated successfully!'));
    console.log(chalk.white(`  ID: ${mural.id}`));
    console.log(chalk.white(`  Title: ${mural.title}`));

    if (options.output) {
      await saveToFile(options.output, mural);
      console.log(chalk.gray(`  Data saved to: ${options.output}`));
    }
  }
}
