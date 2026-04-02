import chalk from 'chalk';
import { MuralApi } from '../api/mural-api.js';
import { formatTable } from '../utils/format-utils.js';

export class TemplateCommands {
  constructor(private api: MuralApi) {}

  async list(options: {
    workspace?: string;
    json?: boolean;
  }): Promise<void> {
    const templates = await this.api.getTemplates(options.workspace);

    if (templates.length === 0) {
      console.log(chalk.yellow('No templates found.'));
      return;
    }

    if (options.json) {
      console.log(JSON.stringify(templates, null, 2));
      return;
    }

    console.log(chalk.blue('Available Templates'));
    console.log('');

    const rows = templates.map((t: any) => ({
      ID: t.id.substring(0, 8) + '...',
      Name: t.name,
      Type: t.type || 'Custom'
    }));

    console.log(formatTable(rows));
    console.log(chalk.gray(`\nTotal: ${templates.length} templates`));
  }

  async create(options: {
    mural: string;
    title: string;
  }): Promise<void> {
    console.log(chalk.blue(`Creating template from mural`));
    console.log(chalk.gray(`Template name: ${options.title}`));

    const template = await this.api.createTemplate(options.mural, options.title);

    console.log(chalk.green('✓ Template created successfully!'));
    console.log(chalk.white(`  ID: ${template.id}`));
    console.log(chalk.white(`  Name: ${template.name}`));
    
    if (template.url) {
      console.log(chalk.white(`  URL: ${template.url}`));
    }
  }
}
