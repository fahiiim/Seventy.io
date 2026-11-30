import React, { useEffect } from 'react';
import {
  articles, articlePath, integrations, integrationPath, solutions, solutionPath, stories, storyPath,
  templates, templatePath, tools, toolPath, webinars, webinarPath,
} from './content';
import { Home } from './Home';
import {
  About, Collection, Demo, Feature, Features, FormPage, Help, Integration, Integrations, NotFound,
  Policy, Pricing, ResourceDetail, Resources, SiteMap, Solution, Solutions, Updates,
} from './Pages';
import { cleanPath, RouterProvider, useRoute } from './router';
import { Footer, Header, HelpWidget } from './ui';
import { Workspace, workspaceSections } from './Workspace';

const pages = {
  '/': { label: 'Home', title: 'Seventy.io | Make work move', description: 'Bring goals, meetings, and metrics into one workspace for growing teams.', view: Home },
  '/features': { label: 'Platform', view: Features },
  '/solutions': { label: 'Solutions', view: Solutions },
  '/pricing': { label: 'Pricing', view: Pricing },
  '/resources': { label: 'Resources', view: Resources },
  '/blog': { label: 'The journal', view: Collection, props: { name: 'blog' } },
  '/templates': { label: 'Templates', view: Collection, props: { name: 'templates' } },
  '/webinars': { label: 'Workshops', view: Collection, props: { name: 'webinars' } },
  '/customer-stories': { label: 'Workflow examples', view: Collection, props: { name: 'customer-stories' } },
  '/integrations': { label: 'Integrations', view: Integrations },
  '/help': { label: 'Help center', view: Help },
  '/about': { label: 'About us', view: About },
  '/updates': { label: 'Product updates', view: Updates },
  '/demo': { label: 'Interactive demo', view: Demo },
  '/signup': { label: 'Start free', view: FormPage, props: { kind: 'signup' } },
  '/login': { label: 'Log in', view: FormPage, props: { kind: 'login' } },
  '/contact': { label: 'Contact us', view: FormPage, props: { kind: 'contact' } },
  '/privacy': { label: 'Privacy', view: Policy, props: { kind: 'privacy' } },
  '/terms': { label: 'Terms', view: Policy, props: { kind: 'terms' } },
  '/sitemap': { label: 'Site map', view: SiteMap },
};

for (const [data, pathFor, view] of [[tools, toolPath, Feature], [solutions, solutionPath, Solution], [integrations, integrationPath, Integration]]) {
  for (const item of data) pages[pathFor(item.slug)] = { label: item.name, description: item.summary, view, props: { item } };
}
for (const [collectionName, data, pathFor] of [['blog', articles, articlePath], ['templates', templates, templatePath], ['webinars', webinars, webinarPath], ['customer-stories', stories, storyPath]]) {
  for (const item of data) pages[pathFor(item.slug)] = { label: item.title, description: item.summary, view: ResourceDetail, props: { collectionName, item } };
}
for (const [section, name] of workspaceSections) {
  pages[section === 'overview' ? '/workspace' : '/workspace/' + section] = { label: 'Workspace · ' + name, view: Workspace, props: { section } };
}

const aliases = {
  '/platform': '/features', '/eos': '/solutions/operating-systems', '/eos/features': '/features', '/eos/pricing': '/pricing',
  '/eos/resources': '/resources', '/eos/blog': '/blog', '/coaches': '/solutions/coaches', '/events': '/webinars',
  '/product-updates': '/updates', '/support': '/help', '/privacy-policy': '/privacy', '/terms-of-use': '/terms',
  '/workspace/overview': '/workspace', '/workspace/insights': '/workspace/scorecards',
};

const notFound = { label: 'Page not found', view: NotFound };
const getPage = (pathname) => Object.hasOwn(pages, aliases[pathname] || pathname) ? pages[aliases[pathname] || pathname] : notFound;
export const routes = [...Object.keys(pages), ...Object.keys(aliases)];

export function pageMeta(path) {
  const page = getPage(cleanPath(path));
  return { title: page.title || page.label + ' | Seventy.io', description: page.description || 'Explore ' + page.label.toLowerCase() + ' in the Seventy.io business operating workspace.' };
}

function RouteView() {
  const { pathname } = useRoute();
  const page = getPage(pathname);
  const { view: View, props } = page;
  useEffect(() => {
    const { title, description } = pageMeta(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [pathname]);

  if (View === Workspace) return <Workspace {...props} />;
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1} key={pathname}><View {...props} {...(View === SiteMap ? { pages } : {})} /></main>
    <Footer />
    <HelpWidget />
  </>;
}

export function App({ initialPath = '/' }) {
  return <RouterProvider initialPath={initialPath}><RouteView /></RouterProvider>;
}

