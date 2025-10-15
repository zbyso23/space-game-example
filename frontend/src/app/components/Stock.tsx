import { useEffect, useMemo, useState } from "react";
import { Button } from "./Button";
import { Resource } from "../types";
import { t, tQuality, tResource } from "../lang/lang";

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

const classesCSS = {
  wrapper: '',
  table: 'min-w-full border-collapse text-xs text-gray-800 dark:text-gray-200',
  th: 'border-b border-gray-200 dark:border-gray-700 p-2',
  tr: 'bg-white dark:bg-gray-900/40 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors',
  td: 'border-b border-gray-100 dark:border-gray-700 p-2',
  input: 'border border-gray-300 dark:border-gray-700 bg-transparent px-2 py-1 text-sm mr-4',
}

export function Stock({ stockTable, isMarket, onTrade }: Props) {
  const [tradeAmounts, setTradeAmounts] = useState<Record<string, string>>({});
  const tradeButtonText = useMemo(() => isMarket ? t('trade.buy') : t('trade.sell'), [isMarket]);
  const resourceHeaderText = useMemo(() => isMarket ? t('trade.price') : t('trade.amount'), [isMarket]);

  useEffect(() => {
    setTradeAmounts(Object.fromEntries(stockTable.map(({ id }) => ([id, '0']))) as Record<string, string>);
  }, [stockTable]);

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
    <div className={classesCSS.wrapper}></div>
  )

  return (
    <div className={classesCSS.wrapper}>
      <table className={classesCSS.table}>
        <colgroup>
          <col className="w-1/2 bg-gray-50 dark:bg-gray-800/60" />
          <col className="w-1/4" />
          <col className="w-1/4" />
        </colgroup>
        <thead className="bg-gray-100 dark:bg-gray-800/80 text-left">
          <tr>
            <th className={classesCSS.th}>{t('trade.type')}</th>
            <th className={classesCSS.th}>{t('trade.quality')}</th>
            <th className={classesCSS.th}>{resourceHeaderText}</th>
            <th className={classesCSS.th}></th>
          </tr>
        </thead>
        <tbody>
          {stockTable.map(({ id, type, quality, amount, price }) => (
            <tr key={id} className={classesCSS.tr}>
              <td className={classesCSS.td}>{tResource(type)}</td>
              <td className={classesCSS.td}>{tQuality(quality)}</td>
              <td className={classesCSS.td}>{isMarket ? price : amount}</td>
              <td className={classesCSS.td}>
                <div className="flex">
                <input className={classesCSS.input} value={tradeAmounts[id] ?? '0'} onChange={e => updateTradeAmount(id, e.target.value)} style={{ width: '50px' }}/>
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