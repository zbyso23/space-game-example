import type { Resource } from "./types";

export class InventoryStore {
  private cargo: Resource[] = [];

  getResource(resource: Resource) {
    return this.cargo.find(c => c.type === resource.type && c.quality === resource.quality);
  }

  load(resource: Resource) {
    const existingContainer = this.getResource(resource);
    if (existingContainer) {
      existingContainer.amount += resource.amount;
      return;
    }
    this.cargo.push({ ...resource });
  }

  unload(resource: Resource) {
    const existingContainer = this.getResource(resource);
    if (!existingContainer || existingContainer.amount < resource.amount) {
      throw new Error("Not enough cargo");
    }
    existingContainer.amount -= resource.amount;
    if (existingContainer.amount === 0) {
      this.cargo = this.cargo.filter(({ type, quality }) => {
        return !(resource.type === type && resource.quality === quality);
      });
    }
  }

  getState() {
    return this.cargo;
  }
}