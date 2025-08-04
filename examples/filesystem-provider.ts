/**
 * Example implementation of the StorageProvider interface
 * This is a simple file system storage provider for demonstration
 */

import * as fs from "fs/promises";
import * as path from "path";
import { StorageProvider, EnhancedStorageProvider, StorageItemMetadata, ListOptions } from "../src";

export class FileSystemStorageProvider implements EnhancedStorageProvider {
  constructor(private basePath: string) {}

  async list(dirPath: string): Promise<string[]> {
    const fullPath = path.join(this.basePath, dirPath);
    try {
      const items = await fs.readdir(fullPath);
      return items;
    } catch (error) {
      throw new Error(`Failed to list directory: ${dirPath}`);
    }
  }

  async get(filePath: string): Promise<Buffer> {
    const fullPath = path.join(this.basePath, filePath);
    try {
      return await fs.readFile(fullPath);
    } catch (error) {
      throw new Error(`Failed to read file: ${filePath}`);
    }
  }

  async put(filePath: string, data: Buffer): Promise<void> {
    const fullPath = path.join(this.basePath, filePath);
    try {
      // Ensure directory exists
      await fs.mkdir(path.dirname(fullPath), { recursive: true });
      await fs.writeFile(fullPath, data);
    } catch (error) {
      throw new Error(`Failed to write file: ${filePath}`);
    }
  }

  async delete(itemPath: string): Promise<void> {
    const fullPath = path.join(this.basePath, itemPath);
    try {
      const stats = await fs.stat(fullPath);
      if (stats.isDirectory()) {
        await fs.rmdir(fullPath, { recursive: true });
      } else {
        await fs.unlink(fullPath);
      }
    } catch (error) {
      throw new Error(`Failed to delete: ${itemPath}`);
    }
  }

  async listWithMetadata(dirPath: string, options?: ListOptions): Promise<StorageItemMetadata[]> {
    const fullPath = path.join(this.basePath, dirPath);
    try {
      const items = await fs.readdir(fullPath);
      const metadata: StorageItemMetadata[] = [];

      for (const item of items) {
        if (options?.limit && metadata.length >= options.limit) {
          break;
        }

        if (options?.prefix && !item.startsWith(options.prefix)) {
          continue;
        }

        const itemPath = path.join(fullPath, item);
        const relativePath = path.join(dirPath, item);
        const stats = await fs.stat(itemPath);

        metadata.push({
          path: relativePath,
          size: stats.size,
          lastModified: stats.mtime,
          isDirectory: stats.isDirectory(),
          mimeType: stats.isDirectory() ? undefined : this.getMimeType(item),
        });
      }

      return metadata;
    } catch (error) {
      throw new Error(`Failed to list directory with metadata: ${dirPath}`);
    }
  }

  async exists(itemPath: string): Promise<boolean> {
    const fullPath = path.join(this.basePath, itemPath);
    try {
      await fs.access(fullPath);
      return true;
    } catch {
      return false;
    }
  }

  async getMetadata(itemPath: string): Promise<StorageItemMetadata> {
    const fullPath = path.join(this.basePath, itemPath);
    try {
      const stats = await fs.stat(fullPath);
      return {
        path: itemPath,
        size: stats.size,
        lastModified: stats.mtime,
        isDirectory: stats.isDirectory(),
        mimeType: stats.isDirectory() ? undefined : this.getMimeType(itemPath),
      };
    } catch (error) {
      throw new Error(`Failed to get metadata: ${itemPath}`);
    }
  }

  async copy(sourcePath: string, destinationPath: string): Promise<void> {
    const fullSourcePath = path.join(this.basePath, sourcePath);
    const fullDestPath = path.join(this.basePath, destinationPath);
    try {
      // Ensure destination directory exists
      await fs.mkdir(path.dirname(fullDestPath), { recursive: true });
      await fs.copyFile(fullSourcePath, fullDestPath);
    } catch (error) {
      throw new Error(`Failed to copy from ${sourcePath} to ${destinationPath}`);
    }
  }

  async move(sourcePath: string, destinationPath: string): Promise<void> {
    const fullSourcePath = path.join(this.basePath, sourcePath);
    const fullDestPath = path.join(this.basePath, destinationPath);
    try {
      // Ensure destination directory exists
      await fs.mkdir(path.dirname(fullDestPath), { recursive: true });
      await fs.rename(fullSourcePath, fullDestPath);
    } catch (error) {
      throw new Error(`Failed to move from ${sourcePath} to ${destinationPath}`);
    }
  }

  private getMimeType(filePath: string): string | undefined {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes: { [key: string]: string } = {
      ".txt": "text/plain",
      ".json": "application/json",
      ".html": "text/html",
      ".css": "text/css",
      ".js": "application/javascript",
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".gif": "image/gif",
      ".pdf": "application/pdf",
    };
    return mimeTypes[ext];
  }
}

// Example usage
async function example() {
  const storage = new FileSystemStorageProvider("/tmp/storage");

  // Store some data
  await storage.put("test/hello.txt", Buffer.from("Hello, World!"));

  // List files
  const files = await storage.list("test");
  console.log("Files:", files);

  // Get file contents
  const content = await storage.get("test/hello.txt");
  console.log("Content:", content.toString());

  // Check if file exists
  const exists = await storage.exists("test/hello.txt");
  console.log("Exists:", exists);

  // Get metadata
  const metadata = await storage.getMetadata("test/hello.txt");
  console.log("Metadata:", metadata);

  // Copy file
  await storage.copy("test/hello.txt", "test/hello-copy.txt");

  // List with metadata
  const itemsWithMetadata = await storage.listWithMetadata("test");
  console.log("Items with metadata:", itemsWithMetadata);
}

// Uncomment to run the example
// example().catch(console.error);
