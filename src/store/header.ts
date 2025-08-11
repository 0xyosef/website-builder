"use client";

import { create } from "zustand";

type Device = "mobile" | "tablet" | "desktop";

type HeaderState = {
  device: Device;
  setDevice: (device: Device) => void;
  getFrameWidth: () => number;
};

export const useHeaderStore = create<HeaderState>()((set, get) => ({
  device: "desktop",
  setDevice: (device) => set({ device }),
  getFrameWidth: () => {
    const { device } = get();
    return device === "mobile" ? 375 : device === "tablet" ? 768 : 1200;
  },
}));
