import React from 'react';
import { renderToString } from 'react-dom/server';
import { App, routes, pageMeta } from './App';

export { routes };
export function render(path) {
  return { ...pageMeta(path), markup: renderToString(<App initialPath={path} />) };
}
