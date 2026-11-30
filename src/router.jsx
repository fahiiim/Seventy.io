import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const Router = createContext(null);
export const cleanPath = (path) => path.replace(/\/+$/, '') || '/';

export function RouterProvider({ initialPath, children }) {
  const [pathname, setPathname] = useState(cleanPath(initialPath));
  const [search, setSearch] = useState('');

  useEffect(() => {
    function readLocation() {
      setPathname(cleanPath(window.location.pathname));
      setSearch(window.location.search);
    }
    readLocation();
    window.addEventListener('popstate', readLocation);
    return () => window.removeEventListener('popstate', readLocation);
  }, []);

  const navigate = useCallback((href) => {
    const url = new URL(href, window.location.href);
    const nextPath = cleanPath(url.pathname);
    if (url.href !== window.location.href) {
      window.history.pushState(null, '', url.pathname + url.search + url.hash);
    }
    setPathname(nextPath);
    setSearch(url.search);
    if (url.hash) {
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
      if (nextPath !== pathname) {
        requestAnimationFrame(() => document.querySelector('main')?.focus({ preventScroll: true }));
      }
    }
  }, [pathname]);

  return <Router.Provider value={{ pathname, search, navigate }}>{children}</Router.Provider>;
}

export const useRoute = () => useContext(Router);

export function Link({ to, onClick, children, ...props }) {
  const { navigate } = useRoute();
  const internal = to.startsWith('/') && !to.startsWith('//');

  function follow(event) {
    onClick?.(event);
    if (!internal || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || props.target || props.download) return;
    event.preventDefault();
    navigate(to);
  }

  return <a href={to} onClick={follow} {...props}>{children}</a>;
}
