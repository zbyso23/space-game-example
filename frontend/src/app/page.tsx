"use client"

import Image from "next/image";
import { useQuery } from '@tanstack/react-query';
import { getHello } from "@/services/main";
import { observer } from "mobx-react-lite";
import { useStores } from '@/stores';
import { Button } from "./components";

export const Home = observer(() => {
  const { data, isLoading } = useQuery({
    queryKey: ['hello'],
    queryFn: () => getHello()
  });
  const { appStore } = useStores();

  if (isLoading) return <p>Loading…</p>

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div>
          <p>Count: {appStore.count}</p>
          <p>Double: {appStore.double}</p>
          <Button variant="primary" onClick={() => appStore.increment()}>
            +1
          </Button>
        </div>
        <p>{data?.message}</p>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a className="flex items-center gap-2 hover:underline hover:underline-offset-4" href="https://google.com" target="_blank" rel="noopener noreferrer">
          <Image aria-hidden src="/file.svg" alt="File icon" width={16} height={16} />
          Link
        </a>
      </footer>
    </div>
  );
});

export default Home;
