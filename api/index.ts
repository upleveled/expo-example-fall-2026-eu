import path from 'node:path';
import { createRequestHandler } from '../util/expoServerVercel.cjs';

export default createRequestHandler({
  build: path.join(import.meta.dirname, '../dist/server'),
});
