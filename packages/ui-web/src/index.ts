/**
 * @eventis/ui-web — primitives shared by Eventis-web-app and Eventis-website.
 *
 * WEB ONLY. React Native has no DOM, so none of this can be shared with the mobile
 * app; mobile consumes @eventis/tokens and builds its own components. A lint rule
 * enforces this — do not attempt to work around it.
 *
 * Keep this package small. It holds what genuinely must look identical across both
 * web surfaces: money rendering, empty and error states, the class merger. Anything
 * used by exactly one app belongs in that app.
 */
export { cn } from './cn.js';
export { Money, type MoneyProps } from './money.js';
export { EmptyState, type EmptyStateProps } from './empty-state.js';
export { ErrorState, type ErrorStateProps } from './error-state.js';
export { VisuallyHidden } from './visually-hidden.js';
