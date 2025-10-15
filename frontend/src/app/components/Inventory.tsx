import { useMemo, useState } from "react";
import { Location, Resource, UserStore } from "../types";
import { Stock } from "./Stock";
import { useSell } from "../libs/game/useGame";
import { createAmountSchema } from "../schemas";
import { toast } from "sonner";
import { extractZodMessage } from "@/utils/zodUtils";
import { t } from "../lang/lang";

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
  }, [store.inventory]);

  const handleSell = (_id: string, resource: Resource) => {
    const inventoryItem = store.inventory.find((item) => item.type === resource.type && item.quality === resource.quality);
    if (!inventoryItem) {
      toast.error(t('errors.cannotFindResource'));
      return false;
    }
    const schema = createAmountSchema(inventoryItem.amount);
    const result = schema.safeParse({ amount: resource.amount });
    if (result.error) {
      toast.error(extractZodMessage(result.error));
      return false;
    }
    sell.mutate({ location, resource });
    return true;
  }

  return (
    <div className="flex flex-row items-center justify-items-center">
      <Stock stockTable={inventory} onTrade={handleSell} />
    </div>
  )
}