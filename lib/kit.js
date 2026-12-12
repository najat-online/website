import { css } from './lit.js';

// The shared look of the small interactive pieces inside pages (trackers, journals, calculators, games), so every
// one feels the same: add `kit` after `base` in a component's styles and use these classes instead of local copies.
// Opt-in on purpose: older apps use some of these class names with their own meaning.
//
//   .panel            a card's inner layout (use with .card): padding and a vertical gap
//   .note             a small muted line of explanation
//   .field > span     a labelled input; .pair puts two fields side by side (one column on a phone)
//   input, select     text and number fields; input[type=checkbox] takes the app colour
//   .result .line .due  a result card with an accent edge, label/value lines and the big figure
//   .bar > i          a progress bar (set the width of <i>)
//   .stats > div      a row of figure tiles: <div><b>12</b><small>label</small></div>
//   .chips            a wrapping row of chips
//   .tint             a soft box in the app colour
// Each app sets --c, its colour; coloured text uses --ct (from base), readable in the dark theme too.
export const kit = css`
    :host { display: block; }
    .panel { padding: 16px; display: grid; gap: 12px; }
    .panel + .panel, .card + .card { margin-top: 12px; }
    .note { color: var(--bb-muted); font-size: .86rem; line-height: 1.7; margin: 0; }
    .field { display: grid; gap: 6px; min-width: 0; }
    .field > span { font-size: .85rem; font-weight: 600; color: var(--bb-muted); }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    @media (max-width: 480px) { .pair { grid-template-columns: 1fr; } }
    input:not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea {
        width: 100%; min-height: 44px; padding: 0 12px; border-radius: var(--bb-radius-sm, 10px); border: 1px solid var(--bb-border);
        background: var(--bb-surface); color: var(--bb-text); font-size: 1rem; font-variant-numeric: tabular-nums;
        transition: border-color .2s, box-shadow .2s;
    }
    textarea { padding: 10px 12px; min-height: 88px; resize: vertical; line-height: 1.7; }
    input:not([type=checkbox]):not([type=radio]):focus, select:focus, textarea:focus {
        outline: 0; border-color: var(--c, var(--bb-primary));
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--c, var(--bb-primary)) 20%, transparent);
    }
    input::placeholder, textarea::placeholder { color: var(--bb-muted); opacity: 1; }
    input[type=checkbox], input[type=radio] { width: 22px; height: 22px; margin: 0; accent-color: var(--c, var(--bb-primary)); flex: none; }
    .result { padding: 16px; display: grid; gap: 10px; border-inline-start: 5px solid var(--c, var(--bb-primary)); }
    .line { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .line > span { color: var(--bb-muted); }
    .line > b { text-align: end; }
    .due { font-size: 1.5rem; font-weight: 700; color: var(--ct); font-variant-numeric: tabular-nums; }
    .bar { height: 8px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
    .bar > i { display: block; height: 100%; background: var(--c, var(--bb-primary)); border-radius: inherit; transition: width .3s; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); gap: 8px; text-align: center; }
    .stats > div { background: var(--bb-surface-2); border-radius: 12px; padding: 8px 4px; display: grid; gap: 2px; }
    .stats b { font-size: 1.5rem; color: var(--ct); font-variant-numeric: tabular-nums; }
    .stats small { color: var(--bb-muted); font-size: .78rem; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .tint { border-radius: 12px; padding: 12px; background: color-mix(in srgb, var(--c, var(--bb-primary)) 10%, transparent); display: grid; gap: 6px; }
`;
