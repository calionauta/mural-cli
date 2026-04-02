import chalk from 'chalk';
import { MuralApi } from '../api/mural-api.js';
import { downloadFile } from '../utils/file-utils.js';

export class ExportCommands {
  constructor(private api: MuralApi) {}

  async exportMural(options: {
    id: string;
    format: string;
    output?: string;
  }): Promise<void> {
    const format = options.format.toLowerCase() as 'png' | 'pdf' | 'svg';
    
    if (!['png', 'pdf', 'svg'].includes(format)) {
      throw new Error('Format must be one of: png, pdf, svg');
    }

    console.log(chalk.blue(`Exporting mural as ${format.toUpperCase()}`));
    console.log(chalk.gray('This may take a moment...'));

    const result = await this.api.exportMural(options.id, format);

    console.log(chalk.green('✓ Export ready!'));
    
    const outputFile = options.output || `mural-${options.id}.${format}`;
    
    await downloadFile(result.url, outputFile);
    
    console.log(chalk.green(`✓ Saved to: ${outputFile}`));
    console.log(chalk.gray(`  URL expires at: ${new Date(result.expiresAt).toLocaleString()}`));
  }
}
