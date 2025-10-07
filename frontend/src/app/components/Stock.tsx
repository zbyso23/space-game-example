import { useMemo, useState } from "react";
import { Button } from "./Button";
import { Resource } from "../types";

type Props = {
  children?: React.ReactNode;
  stockTable: ResourceExtended[];
  tradeButtonText: string;
  onTrade: (id: string, resource: Resource) => void;
}

type ResourceExtended = Resource & {
  id: string;
}

export function Stock({ stockTable, tradeButtonText, onTrade }: Props) {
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
    onTrade(id, resource);
    updateTradeAmount(id, '0');
  }

  if (stockTable.length === 0) return (
    <div className="flex flex-row items-center justify-items-center"></div>
  )

  return (
    <div className="flex flex-row items-center justify-items-center">
      <table className="min-w-full border-collapse text-sm text-gray-800 dark:text-gray-200">
        <colgroup>
          <col className="w-1/2 bg-gray-50 dark:bg-gray-800/60" />
          <col className="w-1/4" />
          <col className="w-1/4" />
        </colgroup>
        <thead className="bg-gray-100 dark:bg-gray-800/80 text-left">
          <tr>
            <th className="border-b border-gray-200 dark:border-gray-700 p-3">Type</th>
            <th className="border-b border-gray-200 dark:border-gray-700 p-3">Quality</th>
            <th className="border-b border-gray-200 dark:border-gray-700 p-3">Amount</th>
            <th className="border-b border-gray-200 dark:border-gray-700 p-3"></th>
          </tr>
        </thead>
        <tbody>
          {stockTable.map(({ id, type, quality, amount }) => (
            <tr key={id} className="bg-white dark:bg-gray-900/40 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors">
              <td className="border-b border-gray-100 dark:border-gray-700 p-3">{type}</td>
              <td className="border-b border-gray-100 dark:border-gray-700 p-3">{quality}</td>
              <td className="border-b border-gray-100 dark:border-gray-700 p-3">{amount}</td>
              <td className="border-b border-gray-100 dark:border-gray-700 p-3">
                <div className="flex">
                <input className="border border-gray-300 dark:border-gray-700 bg-transparent px-2 py-1 text-sm mr-4" value={tradeAmounts[id]} onChange={e => updateTradeAmount(id, e.target.value)} style={{ width: '50px' }}/>
                <Button variant="primary" onClick={() => handleTrade(id, { type, quality, amount: parseInt(tradeAmounts[id]) })}>{tradeButtonText}</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}