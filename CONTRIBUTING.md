# Contributing to Mural CLI

Thank you for your interest in contributing to Mural CLI! We welcome contributions from the community.

## How to Contribute

### Reporting Issues

- Check if the issue already exists
- Provide clear reproduction steps
- Include error messages and environment details

### Submitting Changes

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to your fork (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/mural-cli.git
cd mural-cli

# Install dependencies
npm install

# Build
npm run build

# Test locally
node dist/cli.js --help
```

## Code Style

- Use TypeScript for all new code
- Follow existing code patterns
- Add JSDoc comments for public APIs
- Keep functions focused and small

## Areas for Contribution

- Additional widget types
- More export formats
- Better error handling
- API pagination support
- Webhook integration
- CI/CD examples

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
