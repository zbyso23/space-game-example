import { ChangeEvent, KeyboardEvent, useCallback, useState } from "react";
import { Button } from "./Button";
import { nameSchema } from "../schemas";
import { toast } from "sonner";
import { extractZodMessage } from "@/utils/zodUtils";
import { t } from "../lang/lang";

type Props = {
  children?: React.ReactNode;
  onLogin: (name: string) => void;
}

export function LoginForm({ onLogin }: Props) {
  const [name, setName] = useState('');

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }, []);

  const handleLogin = useCallback(() => {
    const result = nameSchema.safeParse({ name });
    if (!result.success) {
      toast.error(extractZodMessage(result.error));
      return;
    }
    onLogin(name);
  }, [name]);

  const handleKey = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    handleLogin();
  }, [handleLogin]);

  return (
    <div className="flex flex-col items-center justify-items-center">
      <input onKeyUp={handleKey} className="w-full px-4 mb-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" value={name} onChange={handleChange} placeholder={t('common.shipName')} />
      <Button variant="primary" onClick={handleLogin}>{t('common.startGame')}</Button>
    </div>
  )
}