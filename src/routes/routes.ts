import { JSX, lazy, LazyExoticComponent } from "react";
import { NoLazy } from "../01-lazyload/pages";
import { ShoppingPage } from "../02-component-patterns/pages";

type JSXElement = () => JSX.Element;

interface Props {
    to: string;
    path: string;
    name: string;
    Component: LazyExoticComponent<JSXElement> | JSXElement;
}

const LazyLayout = lazy(() => import('../01-lazyload/layout/LazyLayout'));


export const routes: Props[] = [
    // Lazy load carga la pantalla al usuario solo cuando se necesita
    {
        to: '/dashboard-lazy/',
        path: '/dashboard-lazy/*',
        name: 'Dashboard Lazy',
        Component: LazyLayout
    },
    // No Lazy carga la pantalla al usuario de manera inmediata
    {
        to: '/no-lazy',
        path: 'no-lazy',
        name: 'No Lazy',
        Component: NoLazy
    },
    {
        to: '/shopping',
        path: '/shopping',
        name: 'Shopping',
        Component: ShoppingPage
    },
]