import { useState } from "react";
import { Button } from "./Button";
import { nameSchema } from "../schemas";
import { toast } from "sonner";
import { extractZodMessage } from "@/utils/zodUtils";

type Props = {
  children?: React.ReactNode;
  onLogin: (name: string) => void;
}

export function LoginForm({ onLogin }: Props) {
  const [name, setName] = useState('');

  const handleLogin = () => {
    const result = nameSchema.safeParse({ name });
    if(!result.success) {
      toast.error(extractZodMessage(result.error));
      return;
    }
    onLogin(name);
  }

  return (
    <div className="flex flex-col items-center justify-items-center">
      <input className="w-full px-4 mb-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter ship name" />
      <Button variant="primary" onClick={handleLogin}>Start Game</Button>
    </div>
  )
}