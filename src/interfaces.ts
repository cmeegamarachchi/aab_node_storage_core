/**
 * Core storage interface for AppSolve Application Blocks
 * Provides a unified interface for different storage providers
 */
export interface StorageProvider {
  /**
   * List files and directories at the specified path
   * @param path - The path to list contents for
   * @returns Promise resolving to an array of file/directory names
   */
  list(path: string): Promise<string[]>;

  /**
   * Get the contents of a file at the specified path
   * @param path - The path to the file to retrieve
   * @returns Promise resolving to the file contents as a Buffer
   */
  get(path: string): Promise<Buffer>;

  /**
   * Store data at the specified path
   * @param path - The path where the data should be stored
   * @param data - The data to store as a Buffer
   * @returns Promise that resolves when the operation is complete
   */
  put(path: string, data: Buffer): Promise<void>;

  /**
   * Delete the file or directory at the specified path
   * @param path - The path to delete
   * @returns Promise that resolves when the operation is complete
   */
  delete(path: string): Promise<void>;
}
