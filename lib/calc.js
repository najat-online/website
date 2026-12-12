import { css } from './lit.js';

// Shared look of the small calculators (fidya, qada): a form card, a result card, then a <bb-guide>.
// Each app sets --c, its colour.
export const calcStyles = css`
    :host { display: block; min-height: 100vh; }
    main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 64px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
    .intro, .note { color: var(--bb-muted); line-height: 1.7; }
    .intro { text-align: center; }
    .note { font-size: .88rem; margin: 0; }
    .form { padding: 16px; display: grid; gap: 12px; }
    .field { display: grid; gap: 6px; }
    .field > span { font-size: .85rem; font-weight: 600; color: var(--bb-muted); }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    @media (max-width: 480px) { .pair { grid-template-columns: 1fr; } }
    input, select { width: 100%; min-height: 44px; padding: 0 12px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border);
        background: var(--bb-surface); color: var(--bb-text); font-size: 1rem; font-variant-numeric: tabular-nums; }
    input:focus, select:focus { outline: 0; border-color: var(--c); }
    .check { display: flex; align-items: center; gap: 10px; }
    .check input { width: 20px; min-height: 20px; accent-color: var(--c); }
    .result { padding: 18px; display: grid; gap: 10px; border-inline-start: 5px solid var(--c); }
    .line { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .line span { color: var(--bb-muted); }
    .line b { text-align: end; }
    .due { font-size: 1.5rem; color: var(--ct, var(--c, var(--bb-primary))); }
`;
