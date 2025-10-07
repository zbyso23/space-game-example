import { useMemo } from "react";
import { Location, Quality, Resource, ResourceType, UserStore } from "../types";
import { useBuy } from "../libs/game/useGame";
import { Stock } from "./Stock";

type ResourceExtended = Resource & {
  id: string;
}

type Props = {
  children?: React.ReactNode;
  location: Location;
  store: UserStore;
}

export function Market({ store, location }: Props) {
  const buy = useBuy();
  
  const priceTable: ResourceExtended[] = useMemo(() => {
    const table: ResourceExtended[] = [];
    const market = store.markets[location];
    const resourceList = Object.keys(market) as ResourceType[];
    resourceList.forEach((type) => {
      const qualities = Object.keys(market[type]) as Quality[];
      qualities.forEach(quality => {
        table.push({
          id: [type, quality].join(''),
          type,
          quality,
          amount: market[type][quality]
        });
      });
    });
    return table;
  }, [store]);

  const handleBuy = (_id: string, resource: Resource) => {
    buy.mutate({ location, resource });
  }

  return (
    <Stock stockTable={priceTable} onTrade={handleBuy} tradeButtonText="Buy" />
  )
}