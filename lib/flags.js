// Feature flags for content that is not ready to show yet.
//
// SHOW_SETUP_SECTION: the "Connect / Set it up in a few steps" section (#hubungkan)
// still has placeholder values ([MCP server URL], [API KEY], [MAPID API URL]).
// While false, the section (on /how-it-works) and every link to it are left out.
// To re-enable: fill in the real values in content/sections/connect.html and
// public/scripts/landing-3.js, then set SHOW_SETUP_SECTION=true (env) and rebuild.
// The MCP landing shows this section with the server address marked as coming soon.
export const SHOW_SETUP_SECTION = true;
