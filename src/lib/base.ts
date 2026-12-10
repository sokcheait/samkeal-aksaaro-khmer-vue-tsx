const PREFIX = '/vue-tsx';

// '/vue-tsx' when served under the showcase, '' on the React project's own domain
export const BASE: string = (() => {
    const p = window.location.pathname;
    return p === PREFIX || p.startsWith(PREFIX + '/') ? PREFIX : '';
})();

// '/sign-in' -> '/vue-tsx/sign-in' (or '/sign-in' with no prefix)
export const withBase = (path: string): string =>
    BASE + (path.startsWith('/') ? path : '/' + path);

// '/vue-tsx/sign-in' -> '/sign-in', '/vue-tsx' or '/vue-tsx/' -> '/'
export const stripBase = (pathname: string): string => {
    if (BASE && (pathname === BASE || pathname.startsWith(BASE + '/'))) {
        return pathname.slice(BASE.length) || '/';
    }
    return pathname || '/';
};