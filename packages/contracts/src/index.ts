/**
 * @eventis/contracts — the single source of truth for the Eventis API.
 *
 * The API validates incoming requests with these schemas and types every response
 * against them. The web and mobile clients import the same types. A field renamed
 * here breaks the clients in CI, which is the entire point: the alternative is
 * finding out from a crash in production three weeks later.
 *
 * Two rules that keep this honest:
 *  1. The API NEVER returns a database row. Every response goes through an explicit
 *     mapper whose return type is a contract type declared here.
 *  2. Changing or removing a field, or changing an error code, is a BREAKING change.
 *     Old mobile builds do not go away. Add, deprecate, then remove across releases.
 */

export * from './primitives.js';
export * from './money.js';
export * from './errors.js';
export * from './pagination.js';
export * from './auth.js';
export * from './organizers.js';
export * from './events.js';
export * from './orders.js';
export * from './tickets.js';
export * from './config.js';
