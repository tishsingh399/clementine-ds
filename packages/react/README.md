# @clementine-ds/react

React components for `@clementine-ds/elements`, generated with `@lit/react`. They use the same names as `@clementine-ds/ui`, so moving an app over only means changing the import path.

```tsx
import { Button, Select } from '@clementine-ds/react';

<Button variant="brand" pill onClick={start}>Start</Button>
<Select label="Show folder" options={folders} value={folder} onChange={(e) => setFolder(e.currentTarget.value)} />
```

`onChange` and `onInput` give the element as `e.currentTarget`; read `.value` from it.
