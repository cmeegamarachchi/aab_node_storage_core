# AppSolve Application Blocks - Storage Core

TypeScript interfaces for unified storage providers in AppSolve Application Blocks.

## Installation

```bash
npm install aab_node_storage_core
```

## Usage

This package provides a TypeScript interface for implementing storage providers with a unified API.

### Basic Storage Provider Interface

```typescript
import { StorageProvider } from 'aab_node_storage_core';

class MyStorageProvider implements StorageProvider {
  async list(path: string): Promise<string[]> {
    // Implementation for listing files/directories
  }

  async get(path: string): Promise<Buffer> {
    // Implementation for getting file contents
  }

  async put(path: string, data: Buffer): Promise<void> {
    // Implementation for storing data
  }

  async delete(path: string): Promise<void> {
    // Implementation for deleting files/directories
  }
}
```

## Available Interface

### StorageProvider

The core `StorageProvider` interface provides basic storage operations:

- `list(path: string): Promise<string[]>` - List files and directories
- `get(path: string): Promise<Buffer>` - Get file contents
- `put(path: string, data: Buffer): Promise<void>` - Store data
- `delete(path: string): Promise<void>` - Delete files/directories

## TypeScript Support

This package is written in TypeScript and includes full type definitions. No additional `@types` packages are needed.

## Publishing to npm

To publish this package to npm, follow these steps:

### Prerequisites

1. Create an npm account at [npmjs.com](https://www.npmjs.com/) if you don't have one
2. Login to npm in your terminal:
   ```bash
   npm login
   ```
3. Verify your login:
   ```bash
   npm whoami
   ```

### Publishing Steps

1. Update the version in `package.json` (follow [semantic versioning](https://semver.org/)):
   ```bash
   # For patch releases (bug fixes)
   npm version patch
   
   # For minor releases (new features)
   npm version minor
   
   # For major releases (breaking changes)
   npm version major
   ```

2. Build the package (this happens automatically during publish due to `prepublishOnly` script):
   ```bash
   npm run build
   ```

3. Test the package contents before publishing:
   ```bash
   npm pack --dry-run
   ```

4. Publish to npm:
   ```bash
   npm publish
   ```

### Publishing to a Scoped Package (Optional)

If you want to publish under a scope (e.g., `@your-org/aab_node_storage_core`):

1. Update package name in `package.json`:
   ```json
   {
     "name": "@your-org/aab_node_storage_core"
   }
   ```

2. Publish with public access:
   ```bash
   npm publish --access public
   ```

### Automated Publishing (Optional)

For automated publishing via CI/CD, you can:

1. Generate an npm token:
   ```bash
   npm token create
   ```

2. Add to your CI environment as `NPM_TOKEN`

3. Use in CI script:
   ```bash
   echo "//registry.npmjs.org/:_authToken=$NPM_TOKEN" > ~/.npmrc
   npm publish
   ```

### Verification

After publishing, verify your package:

1. Check on npmjs.com: Visit `https://www.npmjs.com/package/aab_node_storage_core`
2. Test installation:
   ```bash
   npm install aab_node_storage_core
   ```

## License

ISC

## Contributing

Issues and pull requests are welcome on [GitHub](https://github.com/cmeegamarachchi/aab_node_storage_core).

## Author

Chintana Meegamarachchi
