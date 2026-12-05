import chalk from 'chalk';
import fs from 'fs-extra';
import { MuralApi } from '../api/mural-api.js';

export class ConvertCommand {
  constructor(private api: MuralApi) {}

  async execute(options: {
    input: string;
    title: string;
    workspace?: string;
    room?: string;
    type: string;
  }): Promise<void> {
    console.log(chalk.blue(`Converting ${options.type} file to Mural`));
    console.log(chalk.gray(`Input: ${options.input}`));

    // Read input file
    const content = await fs.readFile(options.input, 'utf-8');
    
    let widgets: any[] = [];

    if (options.type === 'excalidraw') {
      // Parse Excalidraw JSON
      const excalidraw = JSON.parse(content);
      widgets = this.convertExcalidrawToWidgets(excalidraw);
    } else if (options.type === 'ascii') {
      // Parse ASCII art
      widgets = this.convertAsciiToWidgets(content);
    }

    console.log(chalk.gray(`Converting ${widgets.length} elements...`));

    // Get workspace
    let workspaceId = options.workspace;
    if (!workspaceId) {
      const workspaces = await this.api.getWorkspaces();
      if (workspaces.length === 0) {
        throw new Error('No workspaces found');
      }
      workspaceId = workspaces[0].id;
    }

    // Create mural
    if (!workspaceId) {
      throw new Error('Workspace ID is required');
    }
    
    const mural = await this.api.createMural({
      title: options.title,
      workspaceId,
      roomId: options.room
    });

    console.log(chalk.green('✓ Mural created'));
    console.log(chalk.white(`  ID: ${mural.id}`));

    // Add widgets
    for (const widget of widgets) {
      try {
        await this.api.createWidget(mural.id, widget.type, widget.properties);
      } catch (error) {
        console.log(chalk.yellow(`  Warning: Failed to add widget: ${(error as Error).message}`));
      }
    }

    console.log(chalk.green(`✓ Added ${widgets.length} widgets`));
    console.log(chalk.white(`  URL: ${mural.url || 'Open in Mural to view'}`));
  }

  private convertExcalidrawToWidgets(excalidraw: any): any[] {
    const widgets: any[] = [];

    if (!excalidraw.elements || !Array.isArray(excalidraw.elements)) {
      return widgets;
    }

    for (const element of excalidraw.elements) {
      if (element.type === 'text') {
        widgets.push({
          type: 'text',
          properties: {
            x: element.x,
            y: element.y,
            width: element.width,
            height: element.height,
            text: element.text
          }
        });
      } else if (element.type === 'rectangle') {
        widgets.push({
          type: 'shape',
          properties: {
            x: element.x,
            y: element.y,
            width: element.width,
            height: element.height,
            style: {
              backgroundColor: element.backgroundColor || '#ffffff'
            }
          }
        });
      }
    }

    return widgets;
  }

  private convertAsciiToWidgets(ascii: string): any[] {
    const widgets: any[] = [];
    const lines = ascii.split('\n');
    
    // Simple ASCII to text boxes conversion
    let y = 0;
    for (const line of lines) {
      if (line.trim()) {
        widgets.push({
          type: 'text',
          properties: {
            x: 0,
            y: y * 30,
            width: Math.max(200, line.length * 10),
            height: 30,
            text: line
          }
        });
      }
      y++;
    }

    return widgets;
  }
}
