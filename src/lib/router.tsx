import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';

interface RouterContextType {
  pathname: string;
  searchParams: URLSearchParams;
  push: (href: string) => void;
  replace: (href: string) => void;
  back: () => void;
}

const RouterContext = createContext<RouterContextType | null>(null);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUrl, setCurrentUrl] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentUrl(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const { pathname, searchParams } = useMemo(() => {
    const [pathPart, searchPart] = currentUrl.split('?');
    return {
      pathname: pathPart || '/',
      searchParams: new URLSearchParams(searchPart || ''),
    };
  }, [currentUrl]);

  const push = (href: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', href);
      setCurrentUrl(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const replace = (href: string) => {
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', href);
      setCurrentUrl(href);
    }
  };

  const back = () => {
    if (typeof window !== 'undefined') {
      window.history.back();
    }
  };

  return (
    <RouterContext.Provider value={{ pathname, searchParams, push, replace, back }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return ctx;
}

export function usePathname(): string {
  const ctx = useContext(RouterContext);
  return ctx ? ctx.pathname : '/';
}

export function useSearchParams(): URLSearchParams {
  const ctx = useContext(RouterContext);
  return ctx ? ctx.searchParams : new URLSearchParams();
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  className?: string;
  replace?: boolean;
}

export const Link: React.FC<LinkProps> = ({ href, children, className, replace = false, onClick, ...rest }) => {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);

    // If default was prevented, or target is external/blank, or modified key pressed, allow default
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.shiftKey ||
      href.startsWith('http') ||
      href.startsWith('//') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      return;
    }

    e.preventDefault();
    if (replace) {
      router.replace(href);
    } else {
      router.push(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
};
