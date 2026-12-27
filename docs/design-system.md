# Design system

Follow [Writer’s design system](https://github.com/DopaMindLabs/writer/blob/develop/docs/design-system.md). Keep standalone styles scoped so importing the viewer does not override the host app’s typography, colours or selection styles outside the viewer.

Use [Writer UI](https://github.com/DopaMindLabs/writer-ui) controls through their public package subpaths. The adapters in `src/ui` set PDF-specific sizes and connect typed values to the controls. Both the app and Storybook load Writer UI’s Tailwind theme and component classes through `src/ui/tokens.css`. They also load `src/ui/tokens.scss`, which uses the shared Sass palettes for fixed previews and swatches.

Use `IconName` from `@dopamindlabs/writer-ui/icon` in action lists. Add missing symbols and action names to Writer UI’s [icon catalogue](https://github.com/DopaMindLabs/writer-ui/blob/develop/docs/design-system.md#interface-icons) before updating the dependency pin.
