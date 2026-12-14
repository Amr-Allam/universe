"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KEY = "splashSeen";
const subscribe = () => () => {};

export default function SplashScreen() {
  const seen = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(KEY) === "1",
    () => true, // server: render nothing
  );
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (seen) return;
    const t = setTimeout(() => {
      sessionStorage.setItem(KEY, "1");
      setDone(true);
    }, 2000);
    return () => clearTimeout(t);
  }, [seen]);

  return (
    <AnimatePresence>
      {!seen && !done && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-9999 flex items-center justify-center"
          style={{
            background: "linear-gradient(160deg, #000000 0%, #783f7f 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.img
            src="/logo.png"
            alt="UiVerse"
            className="w-32 h-32 object-contain"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
