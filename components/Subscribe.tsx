"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const Ctx = createContext<() => void>(() => {});
export const useSubscribe = () => useContext(Ctx);

export function SubscribeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const show = useCallback(() => { setSent(false); setOpen(true); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <Ctx.Provider value={show}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-6 backdrop-blur-[2px]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Subscribe" onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[635px] bg-white px-6 pb-16 pt-[160px] sm:px-[113px]"
              initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
              <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-6 top-5 text-black/80 transition hover:rotate-90 hover:text-black">
                <X className="h-6 w-6" strokeWidth={1.6} />
              </button>
              <p className="-mt-[120px] mb-16 text-center text-[15px] leading-6 text-black">Fill out the form below, and you will be subscribed to our newsletters.</p>
              {sent ? (
                <p className="border border-black/20 p-5 text-center text-sm text-black/70">This is a preview, so nothing was sent.</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} aria-label="Schedule Appointment">
                  <p className="mb-6 text-[19px] text-[#16354a]">Contact Information</p>
                  {[["Name", "Full Name*", "text"], ["phone", "Phone*", "tel"], ["email", "Email*", "email"]].map(([label, ph, type]) => (
                    <label key={label} className="mb-4 block">
                      <span className="sr-only">{label}</span>
                      <input required type={type} placeholder={ph} className="h-[58px] w-full border border-[#16354a] px-5 text-lg outline-none transition placeholder:text-black/50 focus:border-black focus:ring-2 focus:ring-black/10" />
                    </label>
                  ))}
                  <div className="flex justify-end">
                    <button className="h-[50px] w-[129px] bg-black text-[13px] uppercase tracking-wide text-white transition hover:bg-[#333]">submit</button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
