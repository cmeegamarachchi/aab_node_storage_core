/**
 * Simple test to verify the interfaces can be imported and used
 */

import { StorageProvider, EnhancedStorageProvider, StorageConfig, StorageItemMetadata, ListOptions } from "../src";

// Test that we can create types using the interfaces
type TestStorageProvider = StorageProvider;
type TestEnhancedProvider = EnhancedStorageProvider;
type TestConfig = StorageConfig;
type TestMetadata = StorageItemMetadata;
type TestOptions = ListOptions;

// Test that we can create a basic class that implements the interface
class TestProvider implements StorageProvider {
  async list(path: string): Promise<string[]> {
    return [`file1.txt`, `file2.txt`];
  }

  async get(path: string): Promise<Buffer> {
    return Buffer.from(`Content of ${path}`);
  }

  async put(path: string, data: Buffer): Promise<void> {
    console.log(`Storing ${data.length} bytes at ${path}`);
  }

  async delete(path: string): Promise<void> {
    console.log(`Deleting ${path}`);
  }
}

// Test configuration
const config: StorageConfig = {
  basePath: "/storage",
  maxFileSize: 1024 * 1024,
  timeout: 30000,
  customOption: "test",
};

// Test metadata
const metadata: StorageItemMetadata = {
  path: "test/file.txt",
  size: 1024,
  lastModified: new Date(),
  isDirectory: false,
  mimeType: "text/plain",
  etag: "abc123",
};

// Test list options
const listOptions: ListOptions = {
  limit: 100,
  prefix: "test/",
  recursive: true,
  includeMetadata: true,
};

console.log("All interface imports and usage tests passed!");
console.log("Configuration:", config);
console.log("Metadata:", metadata);
console.log("List options:", listOptions);

export { TestProvider };
