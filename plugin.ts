import { lazy } from 'react';
import { LayoutDashboard } from 'lucide-react';
import type { BackstagePlugin } from '@carmen/backstage-plugin-sdk';

/**
 * Dashboard Templates plugin — แยกออกมาจาก Reporting (reporting 1.2.0) · ปิดชั่วคราวได้ที่ /backstage/features
 * Split out of Reporting in reporting 1.2.0. Uninstall: drop it from `src/plugins/bundled.ts`. Deactivate: /backstage/features.
 * Route, nav row and feature key are unchanged, so the sidebar position and saved feature states stay as they were.
 */
const plugin: BackstagePlugin = {
  id: 'dashboard_templates',
  name: 'Dashboard Templates',
  version: '1.0.0',
  routes: [
    {
      path: '/dashboard-templates',
      component: lazy(() => import('./pages/DashboardTemplateManagement')),
      requiredPermission: 'dashboard_template.read',
      feature: 'dashboard_templates',
    },
  ],
  nav: [
    { path: '/dashboard-templates', labelKey: 'nav.dashboardTemplates', icon: LayoutDashboard, permission: 'dashboard_template.read', groupKey: 'navGroup.content', feature: 'dashboard_templates', order: 30 },
  ],
  features: [
    { key: 'dashboard_templates', labelKey: 'nav.dashboardTemplates', groupKey: 'navGroup.content', defaultState: 'active', order: 30 },
  ],
};

export default plugin;
