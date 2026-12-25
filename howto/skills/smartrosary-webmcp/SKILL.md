---
name: smartrosary-webmcp
description: Help manage the Smart Rosary Dashboard with its browser WebMCP tools. Use for checking device status and prayer counts, scheduling an existing intention, or appending a bundled intention package.
---

# Smart Rosary Dashboard

Reply in the user's language. Work with the connected tab at https://drlechk.github.io/smartrosary-dashboard/ and the tools it exposes for the current session. A skill alone has no browser connection. Do not configure this page as a remote MCP endpoint.

## Connect and check access

Ask the user to connect their Rosary, approve the connection on the device, open Settings and allow WebMCP for this session. Keep the same tab open. Discover the tools actually available in the client. A safe first check is `smartrosary_device_status` with no arguments. If the tools are unavailable, explain this before proposing a handoff. Do not infer a live connection from a URL, screenshot or previous answer.

## Read and interpret

- `smartrosary_device_status` reports the synced model, firmware, transport, battery and SD readiness. Null means unknown.
- `smartrosary_prayer_counts` reports cumulative totals and dated decades for the current device year. Compare groups and parts I–V only for available data. Describe limitations if the history is incomplete.
- `smartrosary_list_intention_packages` lists public package IDs, languages, calendar months and optional sources. It cannot list personal intentions.

## Schedule one existing intention

Use `smartrosary_schedule_intention` only for an explicitly requested change. Ask for the full title, inclusive dates, mystery and part if missing. The optional planner number `slot` starts at 1. Ask for it if the title is ambiguous. Never probe for private titles. Do not send text, a file or automatic selection settings.

Use Gregorian dates YYYY-MM-DD in 2020–2099, mystery `joyful`, `luminous`, `sorrowful` or `glorious`, and integer part 1–5. The Dashboard saves from 00:00:00 through 23:59:59 UTC. Show the planned change, then let the user review the Dashboard confirmation. Example arguments for an illustrative request follow.

```json
{"title":"Peace","slot":3,"startDate":"2027-05-01","endDate":"2027-05-31","mystery":"luminous","part":2}
```

If the client cannot call the tool, offer only the requested JSON arguments for the Dashboard's WebMCP request field when available. Ask the user to review the matching title, dates and mystery. Say the change is prepared until the Dashboard confirms it. Never silently substitute USB commands or manual edits.

Only report a verified schedule after a `verified` result. For `cancelled`, stop. For `unavailable`, check the connection, exact title, slot, saved drafts and end-date support. For an interrupted or unverified write, reconnect and inspect the schedule before doing anything else. Never automatically repeat a write.

## Append a package

Only on explicit request, match the exact publisher, year and language in the catalogue. Show the source when available. Pass only the matching `packageId` to `smartrosary_install_intention_package`. Leave confirmation and the optional calendar decision to the user. Existing entries stay in place. A sent package still requires reconnection and verification after restart. Never re-send it automatically.

The user can revoke access in Settings or disconnect. See the [Dashboard guide](https://drlechk.github.io/smartrosary-howto/howto/dashboard-en.html#webmcp).
