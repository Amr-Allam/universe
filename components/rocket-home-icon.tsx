"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  /** Increase this number to fire the burst (0 = idle). */
  trigger: number;
  className?: string;
};

export default function RocketHomeIcon({ trigger, className = "" }: Props) {
  const reduce = useReducedMotion();
  const play = trigger > 0 && !reduce;

  return (
    <motion.svg
      key={trigger} // remount on every click so the animation replays
      aria-hidden
      focusable="false"
      viewBox="0 0 104 146"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={`overflow-visible ${className}`}
      initial={play ? { y: 0 } : false}
      animate={{ y: play ? [0, -5, 0] : 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Flames */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
        initial={play ? { scaleY: 0, opacity: 0 } : false}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 9 }}
      >
        <path
          d="M22.5647 97.0155C17.3981 104.849 7.76473 120.616 10.5647 121.016C13.3647 121.416 24.787 114.016 24.5648 116.016C23.9175 121.841 24.1648 130.116 24.5648 130.516C24.9648 130.916 35.0648 121.016 36.5648 121.016C37.2719 121.016 38.5648 136.016 38.5648 136.516"
          strokeWidth="6"
        />
        <path
          d="M71.8271 106.024C75.1502 114.8 81.0915 132.295 78.272 132.071C75.4524 131.848 65.9309 122.123 65.7092 124.123C65.0632 129.949 63.0074 137.968 62.5294 138.27C62.0515 138.573 54.3683 126.699 52.9048 126.37C52.2149 126.215 47.6641 140.566 47.5545 141.054"
          strokeWidth="6"
        />
      </motion.g>

      {/* Body */}
      <path
        d="M41.0648 77.5155L43.5648 55.5155L69.5648 63.0155L63.5648 81.5155"
        strokeWidth="6"
      />
      <path
        d="M19.0647 78.5155C12.0647 85.0155 31.5647 86.5155 32.5648 86.5155"
        strokeWidth="6"
      />
      <path
        d="M83.0682 89.0671C87.3611 97.6006 68.5627 92.2043 67.6255 91.8554"
        strokeWidth="6"
      />
      <path
        d="M13.0642 28.4947L67.8733 3.62443L106.482 45.17"
        strokeWidth="6"
      />
      <path
        d="M5.5545 37.1737C22.7316 32.928 67.1795 30.6522 107.555 55.5155"
        strokeWidth="6"
      />
      <path
        d="M85.5545 89.5155C74.5741 83.7393 45.2016 73.5732 15.5545 79.1183"
        strokeWidth="6"
      />
      <path
        d="M16.0647 79.0156L12.5647 77.5156L16.0647 73.5156L7.56474 65.5156H10.5647C7.56474 61.0156 9.06474 61.0156 16.0647 61.0156C16.0647 61.0156 6.56474 49.5156 5.56474 48.5156C4.56474 47.5156 9.06474 44.0156 9.06474 44.0156L5.56474 37.0155"
        strokeWidth="6"
      />
      <path
        d="M84.5546 89.325L88.3231 89.1016L86.2111 84.4083L96.6758 79.9709L93.8328 79.013C98.0311 75.9482 96.6096 75.4693 89.9761 73.2342C89.9761 73.2342 102.443 65.9873 103.691 65.4127C104.94 64.838 101.73 60.2724 101.73 60.2724L107.155 55.1324"
        strokeWidth="6"
      />
      <path
        d="M66.5648 90.0155L70.5648 101.516C57.5648 105.016 34.2648 100.416 27.0648 92.0155L33.5648 85.0155M27.0648 92.0155C37.0648 91.6822 59.7648 93.1155 70.5648 101.516"
        strokeWidth="6"
      />
    </motion.svg>
  );
}
