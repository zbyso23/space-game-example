import { useState } from "react";
import { Button } from "./Button";

type Props = {
  children?: React.ReactNode;
  onLogin: (name: string) => void;
}

export function LoginForm({ onLogin }: Props) {
  const [name, setName] = useState('');
  return (
    <div className="flex flex-col items-center justify-items-center">
      <input className="w-full px-4 mb-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter ship name" />
      <Button variant="primary" onClick={() => onLogin(name)}>Start Game</Button>
    </div>
  )
}