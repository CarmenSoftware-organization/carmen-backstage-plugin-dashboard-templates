# carmen-backstage-plugin-dashboard-templates

Dashboard Templates plugin for [Carmen Blue Backstage](https://github.com/CarmenSoftware-organization/carmen-backstage):
the system widgets shown on every BU module dashboard, the default BU dashboard, and deploying that default to
business units. Split out of the Reporting plugin (reporting 1.2.0); route, nav row and feature key are unchanged.

Works like a WordPress plugin: production Backstage installs it from a signed `.zip` uploaded on
**/backstage/plugins** (no host rebuild); for development the host mounts this repo as a git submodule.

## Install (production)

From the host checkout: bump `version` in `plugin.ts`, push this repo, then

```bash
bun run plugin:pack dashboardTemplates   # → dist/plugins/carmen-backstage-plugin-dashboard-templates-<version>.zip (signed)
```

Upload the zip on **/backstage/plugins** as a super admin, turn it on, and reload. When moving from a Reporting
zip older than 1.2.0, upload Reporting 1.2.0 **first**: both plugins claiming `/dashboard-templates` is refused
as a duplicate route.

## Develop in the host (submodule)

```bash
git submodule add https://github.com/CarmenSoftware-organization/carmen-backstage-plugin-dashboard-templates.git src/plugins/dashboardTemplates
```

The plugin imports the host only through `@carmen/backstage-plugin-sdk`. Register it in the host's
`src/plugins/bundled.ts`, its `i18n` in `bundledCatalogs.ts`, and its catalog type in `translations.ts`.

## Routes

- `/dashboard-templates` (permission `dashboard_template.read`)

## Feature flags

`dashboard_templates` — switch at `/backstage/features` (`active` / `inactive` / `hide`).

## Backend

`/api-system/dashboard-templates` (list, create, update, delete, reorder, datasets, BU-default version, deploy).
