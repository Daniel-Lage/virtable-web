"use client";

import { Dice } from "@/models/items/dice";
import { useState } from "react";

export function RollDiceButton({ dice }: { dice: Dice }) {
  const [roll, setRoll] = useState<number | undefined>();

  return (
    <>
      <button
        onClick={() => {
          setRoll(Math.ceil(Math.random() * dice.limite));
        }}
        className={
          "border-#e5e7eb cursor-pointer rounded-md border p-2 text-center hover:bg-gray-900"
        }
      >
        Rolar Dado
      </button>
      {roll != null && `Resultado: ${roll}`}
    </>
  );
}
