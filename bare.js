'use strict'

import 'bare-wdk-runtime/global'

export * from './index.js' with { imports: 'bare-wdk-runtime/imports' }

export { default } from './index.js' with { imports: 'bare-wdk-runtime/imports' }
