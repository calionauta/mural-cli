import chalk from 'chalk';
import { MuralApi } from '../api/mural-api.js';
import { formatTable } from '../utils/format-utils.js';

export class WidgetCommands {
  constructor(private api: MuralApi) {}

  async add(options: {
    mural: string;
    type: string;
    text?: string;
    x: string;
    y: string;
    width: string;
    height: string;
    color?: string;
  }): Promise<void> {
    console.log(chalk.blue(`Adding ${options.type} to mural`));

    const properties: Record<string, any> = {
      x: parseInt(options.x),
      y: parseInt(options.y),
      width: parseInt(options.width),
      height: parseInt(options.height)
    };

    if (options.text) {
      properties.text = options.text;
    }

    if (options.color) {
      properties.style = { backgroundColor: options.color };
    }

    // Handle specific widget types
    switch (options.type) {
      case 'sticky_note':
      case 'sticky':
        if (!options.text) {
          throw new Error('Sticky notes require --text');
        }
        break;
      case 'text':
      case 'text_box':
        if (!options.text) {
          throw new Error('Text boxes require --text');
        }
        break;
      case 'shape':
        properties.shape = 'rectangle';
        break;
    }

    const widget = await this.api.createWidget(
      options.mural,
      options.type,
      properties
    );

    console.log(chalk.green('✓ Widget added successfully!'));
    console.log(chalk.white(`  ID: ${widget.id}`));
    console.log(chalk.white(`  Type: ${options.type}`));
    console.log(chalk.white(`  Position: (${options.x}, ${options.y})`));
  }

  async list(options: {
    mural: string;
    json?: boolean;
  }): Promise<void> {
    const widgets = await this.api.getWidgets(options.mural);

    if (widgets.length === 0) {
      console.log(chalk.yellow('No widgets found in this mural.'));
      return;
    }

    if (options.json) {
      console.log(JSON.stringify(widgets, null, 2));
      return;
    }

    console.log(chalk.blue(`Widgets in mural (${widgets.length} total)`));
    console.log('');

    const rows = widgets.slice(0, 20).map((w: any) => ({
      ID: w.id.substring(0, 8) + '...',
      Type: w.type,
      Text: w.text ? (w.text.substring(0, 30) + (w.text.length > 30 ? '...' : '')) : '-'
    }));

    console.log(formatTable(rows));

    if (widgets.length > 20) {
      console.log(chalk.gray(`\n... and ${widgets.length - 20} more widgets`));
    }
  }

  async delete(options: {
    mural: string;
    widget: string;
  }): Promise<void> {
    console.log(chalk.blue(`Deleting widget: ${options.widget}`));
    await this.api.deleteWidget(options.mural, options.widget);
    console.log(chalk.green('✓ Widget deleted successfully'));
  }
}
