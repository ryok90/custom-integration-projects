import { init } from '@module-federation/runtime';

init({
  name: 'aws-vite-host',
  remotes: [],
});

import('./bootstrap');
