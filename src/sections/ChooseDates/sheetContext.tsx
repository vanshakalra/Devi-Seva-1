import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import DatesSheet from './DatesSheet';

const Ctx = createContext<{ openSheet: () => void }>({ openSheet: () => {} });
export const useSheet = () => useContext(Ctx);

/** Holds the open/closed state of the "choose your seva dates" sheet so the hero CTA and the section CTA can both open it. */
export function SheetProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSheet = useCallback(() => setOpen(true), []);
  return (
    <Ctx.Provider value={{ openSheet }}>
      {children}
      <DatesSheet open={open} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
}
