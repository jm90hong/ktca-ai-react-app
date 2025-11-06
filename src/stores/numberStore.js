import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';


const useNumberStore = create(
    persist(
        (set, get) => ({
            //data
            number: 0,

            //actions
            plus: () => {
                set({ number: get().number + 1 });
            },
            minus: () => {
                set({ number: get().number - 1 });
            }
        }),
        {
            name: 'number-store',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ number: state.number })
        }
    )
)

export default useNumberStore;