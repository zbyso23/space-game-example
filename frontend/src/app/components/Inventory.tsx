import { useMemo, useState } from "react";
import { Location, Resource, UserStore } from "../types";
import { Stock } from "./Stock";
import { useSell } from "../libs/game/useGame";

type ResourceExtended = Resource & {
  id: string;
}

type Props = {
  children?: React.ReactNode;
  store: UserStore;
  location: Location;
}

export function Inventory({ store, location }: Props) {
  const sell = useSell();

  const inventory: ResourceExtended[] = useMemo(() => {
    return store.inventory.map((item) => {
      const id = [item.type, item.quality].join('');
      return { ...item, id };
    })
  }, [store]);

  const handleSell = (_id: string, resource: Resource) => {
    sell.mutate({ location, resource });
  }

  return (
    <div className="flex flex-row items-center justify-items-center">
      <Stock stockTable={inventory} onTrade={handleSell} tradeButtonText="Sell" />
    </div>
  )
}