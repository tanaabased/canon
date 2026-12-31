#!/usr/bin/env bun
import { main } from '../sites';

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  console.error('error', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
