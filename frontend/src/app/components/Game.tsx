import { useStores } from "@/stores";
import Image from "next/image";
import { useCallback, useEffect, useMemo } from "react";
import { useNonNullQueryState } from "../hooks/useNonNullQueryState";
import { t, tPlanet } from "../lang/lang";
import { useLogin, useMe, useTravel } from "../libs/game/useGame";
import { Location } from "../types";
import { Inventory } from "./Inventory";
import { LoginForm } from "./LoginForm";
import { Market } from "./Market";
import { SelectRadix } from "./Select/SelectRadix";
import { MUIExample } from "./MuiExample";

const planetList = ['earth', 'mars', 'venus', 'saturn', 'moon', 'europa'] as Location[];
const classesCSS = {
    wrapper: "font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-12 sm:pt-1",
  main: "flex flex-col gap-[32px] row-start-2 items-center sm:items-start"

}

export const Game = () => {
  const [planet, setPlanet] = useNonNullQueryState<Location>('planet', 'earth');
  const { appStore } = useStores();

  const login = useLogin();
  const me = useMe();
  const travel = useTravel();

  useEffect(() => {
    setPlanet(appStore.location);
  }, [appStore.location]);

  useEffect(() => {
    if (planet && planet !== appStore.location) appStore.travel(planet);
  }, [planet]);

  const planetOptions = useMemo(() => planetList.map((planet) => {
    return {
      value: planet,
      label: tPlanet(planet)
    }
  }), []);


  const handleTravel = useCallback((location: Location) => {
    setPlanet(location);
    travel.mutate({ location });
    me.refetch();
  }, [travel]);

  const userStore = me.data;

  return (
    <div className={classesCSS.wrapper}>
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {!userStore && <LoginForm onLogin={login.mutate} />}
        {userStore && <div>
          <p>{t('main.name')}: {userStore.name}</p>
          <p className="my-4">{t('main.location')}: {appStore.formated}</p>
          <p>{t('main.money')}: {userStore.money}</p>
          <p className="mt-2 mb-1 flex">
            <span className="mr-4">{t('main.travel')}:</span>
            <SelectRadix className="mb-4" options={planetOptions} value={planet} onChange={handleTravel} /></p>
          <div className="flex flex-row align-top gap-2">
            <Inventory store={userStore} location={appStore.location} />
            <Market store={userStore} location={appStore.location} />
          </div>
          {/* <pre>{JSON.stringify(userStore.markets, null, 2)}</pre> */}
        </div>}
        <MUIExample />
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a className="flex items-center gap-2 hover:underline hover:underline-offset-4" href="https://google.com" target="_blank" rel="noopener noreferrer">
          <Image aria-hidden src="/file.svg" alt="File icon" width={16} height={16} />
          Link
        </a>
      </footer>
    </div>
  )
}