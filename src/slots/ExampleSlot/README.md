# ExampleSlot

A demonstration slot, rendered inside `ExamplePage`, showing how this app
exposes an extension point consumers can fill via `site.config.*.tsx`.

## Slot ID

`org.openedx.frontend.slot.template.example.v1`

## Example: appending a widget from site config

```tsx
import { SiteConfig, WidgetOperationTypes } from '@openedx/frontend-base';
import { templateApp } from '@openedx/frontend-template-application';

const siteConfig: SiteConfig = {
  // ...
  apps: [
    templateApp,
    {
      appId: 'my.app',
      slots: [
        {
          slotId: 'org.openedx.frontend.slot.template.example.v1',
          id: 'my.widget',
          op: WidgetOperationTypes.APPEND,
          element: <p>Hello from a site-supplied widget!</p>,
        },
      ],
    },
  ],
};

export default siteConfig;
```
