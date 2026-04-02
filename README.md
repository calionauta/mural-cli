# Mural CLI

Create, manage, and automate Mural.co collaborative whiteboards via command line. Convert ASCII art and Excalidraw diagrams into interactive Mural boards instantly.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm version](https://img.shields.io/npm/v/mural-cli.svg)](https://www.npmjs.com/package/mural-cli)

## Features

- 🎨 **Create murals** from command line with templates
- 📝 **Add widgets** programmatically (sticky notes, text, shapes, images)
- 🔄 **Convert ASCII/Excalidraw** to interactive Mural boards
- 📦 **Bulk operations** - create multiple murals from JSON
- 📤 **Export murals** to PNG, PDF, SVG
- 🎯 **Templates** - use built-in or custom templates
- 🔧 **Interactive mode** for seamless workflow
- 🤖 **Automation-ready** - perfect for CI/CD and scripts

## Installation

```bash
npm install -g mural-cli
```

Or use with npx (no installation):

```bash
npx mural-cli --help
```

## Quick Start

### 1. Authentication

Get your API token from [Mural Apps](https://app.mural.co/me/apps) and set it:

```bash
# Option 1: Environment variable
export MURAL_API_TOKEN="your-api-token"

# Option 2: Interactive setup
mural-cli auth --setup

# Option 3: Save token
mural-cli auth --token your-api-token
```

### 2. Create Your First Mural

```bash
mural-cli create -t "My Project Board"
```

### 3. Add Widgets

```bash
# Add a sticky note
mural-cli widget:add -m MURAL_ID -t sticky_note --text "Hello World" --x 100 --y 100

# Add a text box
mural-cli widget:add -m MURAL_ID -t text --text "Project Goals" --x 200 --y 50

# Add a shape
mural-cli widget:add -m MURAL_ID -t shape --x 300 --y 200 --width 200 --height 100 --color "#ff6b6b"
```

### 4. Convert from Excalidraw

```bash
mural-cli convert -i diagram.excalidraw -t "Converted Diagram" -w WORKSPACE_ID
```

## Commands

### Murals

```bash
# Create a new mural
mural-cli create -t "Board Title" [-w workspace_id] [-r room_id] [--template template_id]

# List all murals
mural-cli list [-w workspace_id] [--json]

# Get mural details
mural-cli get -i MURAL_ID [--json]

# Duplicate a mural
mural-cli duplicate -i MURAL_ID [-t "New Title"]

# Delete a mural
mural-cli delete -i MURAL_ID [--force]
```

### Widgets

```bash
# Add a widget
mural-cli widget:add -m MURAL_ID -t TYPE [options]

# List all widgets
mural-cli widget:list -m MURAL_ID [--json]

# Delete a widget
mural-cli widget:delete -m MURAL_ID -w WIDGET_ID
```

Widget types: `sticky_note`, `text`, `shape`, `image`, `title`, `area`, `arrow`

### Templates

```bash
# List available templates
mural-cli template:list [-w workspace_id]

# Create custom template from mural
mural-cli template:create -m MURAL_ID -t "Template Name"
```

### Export

```bash
# Export mural to file
mural-cli export -i MURAL_ID -f png [-o output.png]
mural-cli export -i MURAL_ID -f pdf [-o output.pdf]
mural-cli export -i MURAL_ID -f svg [-o output.svg]
```

### Conversion

```bash
# Convert Excalidraw JSON to Mural
mural-cli convert -i diagram.excalidraw -t "Board Title" --type excalidraw

# Convert ASCII art to Mural
mural-cli convert -i diagram.txt -t "Board Title" --type ascii
```

### Bulk Operations

```bash
# Create multiple murals from JSON file
mural-cli bulk:create -f murals.json
```

Example `murals.json`:
```json
{
  "murals": [
    {
      "title": "Project A",
      "workspaceId": "workspace123",
      "templateId": "template456"
    },
    {
      "title": "Project B",
      "workspaceId": "workspace123"
    }
  ]
}
```

### Interactive Mode

```bash
# Start interactive REPL
mural-cli interactive

# Or use short alias
mural-cli i
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MURAL_API_TOKEN` | Your Mural API OAuth token | Yes |
| `MURAL_WORKSPACE_ID` | Default workspace ID | No |

## API Token Setup

1. Go to [Mural Apps](https://app.mural.co/me/apps)
2. Click "Register your app"
3. Fill in the app details
4. Copy the OAuth token
5. Set as environment variable: `export MURAL_API_TOKEN="your-token"`

## Examples

### Create a Kanban Board

```bash
# Create mural
mural-cli create -t "Sprint Planning" -w WORKSPACE_ID

# Add columns as areas
mural-cli widget:add -m MURAL_ID -t area --text "To Do" --x 100 --y 100 --width 200 --height 400 --color "#ff6b6b"
mural-cli widget:add -m MURAL_ID -t area --text "Doing" --x 350 --y 100 --width 200 --height 400 --color "#ffd93d"
mural-cli widget:add -m MURAL_ID -t area --text "Done" --x 600 --y 100 --width 200 --height 400 --color "#6bcf7f"

# Add sticky notes
mural-cli widget:add -m MURAL_ID -t sticky_note --text "Task 1" --x 150 --y 150 --color "#ffffff"
mural-cli widget:add -m MURAL_ID -t sticky_note --text "Task 2" --x 400 --y 150 --color "#ffffff"
```

### Import from Excalidraw

```bash
# Convert your Excalidraw diagram
mural-cli convert -i architecture.excalidraw -t "System Architecture" -w WORKSPACE_ID

# List widgets to verify
mural-cli widget:list -m NEW_MURAL_ID
```

### Batch Create from Template

```bash
# Create template from existing mural
mural-cli template:create -m SOURCE_MURAL_ID -t "Retrospective Template"

# Create multiple retrospectives
mural-cli create -t "Sprint 1 Retro" --template TEMPLATE_ID
mural-cli create -t "Sprint 2 Retro" --template TEMPLATE_ID
mural-cli create -t "Sprint 3 Retro" --template TEMPLATE_ID
```

## Architecture

```
mural-cli/
├── src/
│   ├── cli.ts                 # Main CLI entry point
│   ├── api/
│   │   └── mural-api.ts       # Mural API client
│   ├── commands/
│   │   ├── mural-commands.ts  # Mural CRUD operations
│   │   ├── widget-commands.ts # Widget operations
│   │   ├── template-commands.ts # Template operations
│   │   ├── export-commands.ts # Export operations
│   │   ├── convert-command.ts # ASCII/Excalidraw conversion
│   │   ├── auth-command.ts   # Authentication setup
│   │   ├── interactive-mode.ts # REPL mode
│   │   └── bulk-commands.ts  # Bulk operations
│   └── utils/
│       ├── file-utils.ts      # File operations
│       ├── format-utils.ts    # Output formatting
│       └── validate-env.ts    # Environment validation
└── package.json
```

## Development

```bash
# Clone repository
git clone https://github.com/renatocaliari/mural-cli.git
cd mural-cli

# Install dependencies
npm install

# Build
npm run build

# Run in development
npm run dev -- create -t "Test Board"

# Run tests
npm test
```

## Related Projects

- [ASCII2Board](https://github.com/renatocaliari/ascii2board) - Convert ASCII art to Excalidraw
- [Excalidraw](https://excalidraw.com) - Virtual whiteboard for sketching
- [Mural](https://mural.co) - Collaborative intelligence platform

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Contributing

Contributions welcome! Please open an issue or submit a PR.

## Support

- 📖 [Mural API Documentation](https://developers.mural.co/public/docs)
- 🐛 [Report Issues](https://github.com/renatocaliari/mural-cli/issues)
- 💡 [Feature Requests](https://github.com/renatocaliari/mural-cli/discussions)

---

**Made with ❤️ for the Mural community**
