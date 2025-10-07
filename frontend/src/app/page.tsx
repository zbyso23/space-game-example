"use client"

import Image from "next/image";
import { observer } from "mobx-react-lite";
import { useStores } from '@/stores';
import { LoginForm } from "./components";
import { useLogin, useMe } from "./libs/game/useGame";
import { Inventory } from "./components/Inventory";
import { Market } from "./components/Market";

export const Home = observer(() => {
  const { appStore } = useStores();

  const login = useLogin();
  const me = useMe();

  let content;

  const userStore = me.data;
      content = <pre>{JSON.stringify(me.data, null, 2)}</pre>;

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {!userStore && <LoginForm onLogin={login.mutate} />}
        {userStore && <div>
          <p>Name: {userStore.name}</p>
          <p>Money: {userStore.money}</p>
          <Inventory store={userStore} location={appStore.location} />
          <p className="my-4">Location: {appStore.formated}</p>
          <Market store={userStore} location={appStore.location} />
        </div>}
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
