import { useMemo } from "react";
import { Location, Quality, Resource, ResourceType, UserStore } from "../types";
import { useBuy } from "../libs/game/useGame";
import { Stock } from "./Stock";
import { amountSchema } from "../schemas";
import { toast } from "sonner";
import { extractZodMessage } from "@/utils/zodUtils";

type ResourceExtended = Resource & {
  id: string;
  price: number;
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
          amount: 0,
          price: market[type][quality]
        });
      });
    });
    return table;
  }, [store, location]);

  const handleBuy = (_id: string, resource: Resource) => {
    const result = amountSchema.safeParse({ amount: resource.amount });
    if (!result.success) {
      toast.error(extractZodMessage(result.error));
      return false;
    }
    buy.mutate({ location, resource });
    return true;
  }

  return (
    <Stock stockTable={priceTable} onTrade={handleBuy} isMarket />
  )
}