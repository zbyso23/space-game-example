import { InventoryStore } from "./InventoryStore";
import { MarketStore } from "./MarketStore";
import type { Location, Resource } from "./types";

export class UserStore {
  name: string;
  credit: number;
  inventory: InventoryStore;
  markets: MarketStore;

  constructor(name: string) {
    this.name = name;
    this.credit = 1000;
    this.inventory = new InventoryStore();
    this.markets = new MarketStore();
  }

  addCredit(amount: number) {
    this.credit += amount;
  }

  spendCredit(amount: number) {
    if (amount > this.credit) {
      throw new Error("Not enough credit");
    }
    this.credit -= amount;
  }

  getBalance(): number {
    return this.credit;
  }

  travel() {
    this.markets.updatePrices();
  }

  buy(location: Location, resource: Resource) {
    const marketPrices = this.markets.getPrices(location);
    const marketPrice = marketPrices[resource.type][resource.quality];
    this.spendCredit(marketPrice * resource.amount);
    this.inventory.load(resource);
  }

  sell(location: Location, resource: Resource) {
    const existingContainer = this.inventory.getResource(resource);
    if (!existingContainer || existingContainer.amount < resource.amount) {
      throw new Error(`Not enough resources`);
    }
    const marketPrices = this.markets.getPrices(location);
    const marketPrice = marketPrices[resource.type][resource.quality];
    this.addCredit(marketPrice * resource.amount);
    this.inventory.unload(resource);
  }

  getState() {
    return {
      name: this.name,
      money: this.credit,
      inventory: this.inventory.getState(),
      markets: {
        earth: this.markets.getPrices("earth"),
        europa: this.markets.getPrices("europa"),
        mars: this.markets.getPrices("mars"),
        moon: this.markets.getPrices("moon"),
        saturn: this.markets.getPrices("saturn"),
        venus: this.markets.getPrices("venus"),
      },
    };
  }
}