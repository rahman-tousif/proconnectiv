import { type Creator, type InsertCreator } from "@shared/schema";

export interface IStorage {
  getCreators(search?: string, platform?: string): Promise<Creator[]>;
  getCreator(id: number): Promise<Creator | undefined>;
  createCreator(creator: InsertCreator): Promise<Creator>;
}

export class MemoryStorage implements IStorage {
  private creators: Creator[] = [];
  private nextId = 1;

  async getCreators(search?: string, platform?: string): Promise<Creator[]> {
    let results = this.creators;

    if (search) {
      const searchLower = search.toLowerCase();
      results = results.filter(
        (c) =>
          c.displayName.toLowerCase().includes(searchLower) ||
          c.username.toLowerCase().includes(searchLower) ||
          c.bio.toLowerCase().includes(searchLower)
      );
    }

    if (platform) {
      results = results.filter((c) => c.socialPlatform === platform);
    }

    return results;
  }

  async getCreator(id: number): Promise<Creator | undefined> {
    return this.creators.find((c) => c.id === id);
  }

  async createCreator(insertCreator: InsertCreator): Promise<Creator> {
    const creator: Creator = {
      id: this.nextId++,
      username: insertCreator.username,
      displayName: insertCreator.displayName,
      bio: insertCreator.bio,
      socialHandle: insertCreator.socialHandle,
      socialPlatform: insertCreator.socialPlatform,
      price: insertCreator.price,
      imageUrl: insertCreator.imageUrl,
      isVerified: insertCreator.isVerified ?? false,
      availability: insertCreator.availability ?? "Available for sessions",
    };
    this.creators.push(creator);
    return creator;
  }
}

export const storage = new MemoryStorage();
