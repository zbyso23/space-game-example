import { useMemo, useState } from "react";
import { Button } from "./Button";
import { Resource } from "../types";

type Props = {
  children?: React.ReactNode;
  stockTable: ResourceExtended[];
  isMarket?: boolean;
  onTrade: (id: string, resource: Resource) => boolean;
}

type ResourceExtended = Resource & {
  id: string;
  price?: number;
}

export function Stock({ stockTable, isMarket, onTrade }: Props) {
  const tradeButtonText = useMemo(() => isMarket ? 'Buy' : 'Sell', [isMarket]);
  const resourceHeaderText = useMemo(() => isMarket ? 'Price' : 'Amount', [isMarket]);
  const amounts = useMemo(() => {
    return Object.fromEntries(stockTable.map(({ id }) => ([id, '0']))) as Record<string, string>;
  }, [stockTable]);

  const [tradeAmounts, setTradeAmounts] = useState<Record<string, string>>(amounts);

  const updateTradeAmount = (id: string, value: string) => {
    setTradeAmounts(current => {
      current[id] = value;
      return { ...current };
    });
  }

  const handleTrade = (id: string, resource: Resource) => {
    const result = onTrade(id, resource);
    if (result) updateTradeAmount(id, '0');
  }

  if (stockTable.length === 0) return (
    <div className="flex flex-row items-center justify-items-center"></div>
  )

  return (
    <div className="flex flex-row items-center justify-items-center">
      <table className="min-w-full border-collapse text-xs text-gray-800 dark:text-gray-200">
        <colgroup>
          <col className="w-1/2 bg-gray-50 dark:bg-gray-800/60" />
          <col className="w-1/4" />
          <col className="w-1/4" />
        </colgroup>
        <thead className="bg-gray-100 dark:bg-gray-800/80 text-left">
          <tr>
            <th className="border-b border-gray-200 dark:border-gray-700 p-2">Type</th>
            <th className="border-b border-gray-200 dark:border-gray-700 p-2">Quality</th>
            <th className="border-b border-gray-200 dark:border-gray-700 p-2">{resourceHeaderText}</th>
            <th className="border-b border-gray-200 dark:border-gray-700 p-2"></th>
          </tr>
        </thead>
        <tbody>
          {stockTable.map(({ id, type, quality, amount, price }) => (
            <tr key={id} className="bg-white dark:bg-gray-900/40 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors">
              <td className="border-b border-gray-100 dark:border-gray-700 p-2">{type}</td>
              <td className="border-b border-gray-100 dark:border-gray-700 p-2">{quality}</td>
              <td className="border-b border-gray-100 dark:border-gray-700 p-2">{isMarket ? price : amount}</td>
              <td className="border-b border-gray-100 dark:border-gray-700 p-2">
                <div className="flex">
                <input className="border border-gray-300 dark:border-gray-700 bg-transparent px-2 py-1 text-sm mr-4" value={tradeAmounts[id]} onChange={e => updateTradeAmount(id, e.target.value)} style={{ width: '50px' }}/>
                <Button variant="primary" onClick={() => handleTrade(id, { type, quality, amount: Number(tradeAmounts[id]) })}>{tradeButtonText}</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}