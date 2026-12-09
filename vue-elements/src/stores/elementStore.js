import { defineStore } from 'pinia';
import { useAuthStore } from './authStore';

const API_URL = 'http://localhost:3000/api/elements';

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

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Błąd HTTP: ${response.status}`);
      }

      let result = await response.json();
      this.elements = result.data;

      this.loaded = true;
    },

    async fetchElement(atomicNumber) {
      const response = await fetch(`${API_URL}/${atomicNumber}`);

      if (!response.ok) {
        throw new Error(`Błąd HTTP: ${response.status}`);
      }

      return await response.json();
    },

    async createElement(element) {
      const authStore = useAuthStore();

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authStore.authorizationHeader
        },
        body: JSON.stringify(element)
      });

      if (!response.ok) {
        throw new Error(
          `Błąd HTTP ${response.status}: ${await response.text()}`
        );
      }

      this.elements.push({ ...element });
    },

    async updateElement(atomicNumber, element) {
      const authStore = useAuthStore();

      const response = await fetch(`${API_URL}/${atomicNumber}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authStore.authorizationHeader
        },
        body: JSON.stringify(element)
      });

      if (!response.ok) {
        throw new Error(
          `Błąd HTTP ${response.status}: ${await response.text()}`
        );
      }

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
      const authStore = useAuthStore();

      const response = await fetch(`${API_URL}/${atomicNumber}`, {
        method: 'DELETE',
        headers: authStore.authorizationHeader
      });

      if (!response.ok) {
        throw new Error(
          `Błąd HTTP ${response.status}: ${await response.text()}`
        );
      }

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