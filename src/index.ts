/**
 * @amlplugins/google-cloud-asset
 *
 * Thin namespaced re-export of the native @google-cloud/asset SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Asset Inventory.
 */

import * as _sdk from "@google-cloud/asset";
export * from "@google-cloud/asset";
export { _sdk as sdk };
export default _sdk;
