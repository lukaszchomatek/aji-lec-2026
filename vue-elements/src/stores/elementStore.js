import { defineStore } from 'pinia';
import { elementApi } from '@/api/elementApi';

export const useElementStore = defineStore('elements', {
  state: () => ({
    elements: [],
    loaded: false,

    filters: {
      search: '',
      metal: 'all'
    }
  }),

  getters: {
    elementCount: state => state.elements.length,

    metals: state =>
      state.elements.filter(element => element.isMetal),

    nonMetals: state =>
      state.elements.filter(element => !element.isMetal),

    filteredElements(state) {
      const search = state.filters.search.toLowerCase();

      return state.elements.filter(element => {
        const matchesSearch =
          element.name.toLowerCase().includes(search) ||
          element.symbol.toLowerCase().includes(search);

        const matchesMetal =
          state.filters.metal === 'all' ||
          (state.filters.metal === 'metal' && element.isMetal) ||
          (state.filters.metal === 'nonMetal' && !element.isMetal);

        return matchesSearch && matchesMetal;
      });
    }
  },

  actions: {
    async fetchElements(force = false) {
      if (this.loaded && !force) {
        return;
      }

      const result = await elementApi.getAll();
      this.elements = result.data;
      this.loaded = true;
    },

    async fetchElement(atomicNumber) {
      return await elementApi.getById(atomicNumber);
    },

    async createElement(element) {
      await elementApi.create(element);

      this.elements.push({ ...element });
    },

    async updateElement(atomicNumber, element) {
      await elementApi.update(atomicNumber, element);

      const index = this.elements.findIndex(
        item => item.atomicNumber === Number(atomicNumber)
      );

      if (index !== -1) {
        this.elements[index] = {
          ...this.elements[index],
          ...element
        };
      }
    },

    async deleteElement(atomicNumber) {
      await elementApi.remove(atomicNumber);

      this.elements = this.elements.filter(
        element => element.atomicNumber !== Number(atomicNumber)
      );
    },

    resetFilters() {
      this.filters.search = '';
      this.filters.metal = 'all';
    }
  }
});