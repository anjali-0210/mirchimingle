"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Branch } from "@/lib/types";

interface BranchState {
  branch: Branch | null;
  pickerOpen: boolean;
  setBranch: (b: Branch) => void;
  openPicker: () => void;
  closePicker: () => void;
}

export const useBranch = create<BranchState>()(
  persist(
    (set) => ({
      branch: null,
      pickerOpen: false,
      setBranch: (branch) => {
        // mirror to a cookie so the server can read the choice if needed
        if (typeof document !== "undefined")
          document.cookie = `mm_branch=${branch.id}; path=/; max-age=${60 * 60 * 24 * 30}`;
        set({ branch, pickerOpen: false });
      },
      openPicker: () => set({ pickerOpen: true }),
      closePicker: () => set({ pickerOpen: false }),
    }),
    { name: "mm_branch" }
  )
);
