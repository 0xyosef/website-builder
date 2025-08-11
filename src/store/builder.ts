"use client"
import type { SectionInstance } from "@/type/section";
import { create } from "zustand"


type BuilderState = {
  sections: SectionInstance[];
  selectedId: string | null;
  addSection: (instance: SectionInstance, index?: number) => void
  removeSection: (id: string) => void
  moveSection: (from: number, to: number) => void
  updateProp: (id: string, key: string, value: unknown) => void
  select: (id: string | null) => void
  setAll: (sections: SectionInstance[]) => void
  clear: () => void
}


export const useBuilderStore = create<BuilderState>()((set, get) => ({
    sections: [],
    selectedId: null,
    
    addSection: (instance, index) => {
        set((state) => {
            const next = [...state.sections];
             if (typeof index === "number" && index >= 0 && index <= next.length) {
                next.splice(index, 0, instance);
            }else {
                next.push(instance);
            }
            console.log("Adding section", instance, next);
            return { sections: next, selectedId: instance.id };
        });
    },
    removeSection: (id) => {
        set((state) => {
            const idx = state.sections.findIndex((s) => s.id === id);
            const next = state.sections.filter((s) => s.id !== id);

            let selectedId = state.selectedId;
            if (selectedId === id) {
                const nextIdx = Math.min(idx, next.length - 1);
                selectedId = nextIdx >= 0 ? next[nextIdx].id : null;
            }
            return { sections: next, selectedId };
        });
    },
    moveSection: (from, to) =>
        set((state) => {
        const next = [...state.sections]
        const [item] = next.splice(from, 1)
        next.splice(to, 0, item)
        return { sections: next }
    }),
    updateProp: (id, key, value) =>
        set((state) => ({
        sections: state.sections.map((s) => (s.id === id ? { ...s, props: { ...s.props, [key]: value } } : s)),
    })),
   select: (id) => set({ selectedId: id }),
   setAll: (sections) => set({ sections, selectedId: sections[0]?.id ?? null }),
   clear: () => set({ sections: [], selectedId: null }),
}));