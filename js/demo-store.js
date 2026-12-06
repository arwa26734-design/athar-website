import { samples } from './data.js';

const prefix = 'athar-preview:';
export const demo = {
  get(entity) {
    try {
      const value = sessionStorage.getItem(prefix + entity);
      return value === null ? structuredClone(samples[entity]) : JSON.parse(value);
    } catch {
      return structuredClone(samples[entity]);
    }
  },
  set(entity, value) {
    sessionStorage.setItem(prefix + entity, JSON.stringify(value));
  },
  activity(label) {
    try { this.set('activity', [{label,date:new Date().toISOString()}, ...this.get('activity')].slice(0,20)); } catch {}
  },
};
