import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {
  renderCategoryPieChart,
  type CategoryPieOptions,
  type CategorySlice,
} from './charts/categoryPieChart.ts';

declare global {
  interface Window {
    renderCategoryPieChart?: (
      container: HTMLElement | null,
      data: CategorySlice[],
      options?: CategoryPieOptions,
    ) => void;
    __onD3PieReady?: () => void;
  }
}

window.renderCategoryPieChart = renderCategoryPieChart;
if (typeof window.__onD3PieReady === 'function') {
  window.__onD3PieReady();
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
