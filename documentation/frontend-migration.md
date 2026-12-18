# Frontend migration

React 18, Motion, React Aria and Keen Slider are pinned direct dependencies. Vite builds a portable frontend artifact. Existing GitHub Pages source remains unchanged until the bundled artifact passes checks and Pages deployment mode is confirmed. No backend changes.

Legacy DOM modules remain during migration. Do not remove accepted visual effects or original assets. Move navigation and forms to React state before retiring old handlers. Old battle-wear and emblem-preview experiments are inactive; retain in history until reference audit is complete.
