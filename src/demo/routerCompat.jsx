'use client';

import React from 'react';
import NextLink from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

const mapDemoPath = (to) => {
  if (!to || typeof to !== 'string') return '/demo';
  if (to === '/admin') return '/demo';
  if (to === '/projector') return '/demo/projector';
  if (to === '/login') return '/';
  if (to.startsWith('/admin/')) return `/demo/${to.slice('/admin/'.length)}`;
  return to;
};

export const useNavigate = () => {
  const router = useRouter();
  return (to, options) => {
    const mapped = mapDemoPath(to);
    if (options?.replace) {
      router.replace(mapped);
    } else {
      router.push(mapped);
    }
  };
};

export const Link = ({ to, href, children, ...props }) => {
  const target = mapDemoPath(to || href);
  return (
    <NextLink href={target} {...props}>
      {children}
    </NextLink>
  );
};

export const NavLink = ({ to, end, className, children, ...props }) => {
  const pathname = usePathname();
  const target = mapDemoPath(to);
  const isActive = end ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
  const resolvedClassName = typeof className === 'function' ? className({ isActive }) : className;

  return (
    <NextLink href={target} className={resolvedClassName} {...props}>
      {children}
    </NextLink>
  );
};
