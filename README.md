# vue-js: Vue 3 + TSX

The same Khmer OCR frontend, rebuilt with Vue 3, Vue Router and TSX (`@vitejs/plugin-vue-jsx`).
It calls the same Python API as the React version.

## Run
    npm install
    npm run dev          # http://localhost:5173, /api is proxied to VITE_API_URL or http://localhost:8001
    npm run build        # type-check + production build in dist/

For a deployed build set `VITE_API_URL` (see `.env.example`) or keep the `vercel.json` rewrites.

## Structure
    src/lib/auth.ts      session, refresh-token rotation, authFetch (Bearer token + retry on 401)
    src/lib/http.ts      API base URL, JSON and error helpers
    src/lib/style.ts     the 9 colour styles (data-style on <html>)
    src/lib/history.ts   scan history kept in localStorage
    src/router.ts        routes + sign-in guard
    src/layouts/         AuthLayout, MainLayout
    src/pages/           Home, Login, Register, Dashboard, OcrPage (ID card + passport), FaceCompare, NotFound

## API calls
    POST /api/auth/login | register | refresh | logout
    GET  /api/users/me
    POST /api/id-card-ocr      (multipart: image)
    POST /api/passport-ocr     (multipart: image)
    POST /api/face-compare     (multipart: id_image, selfie)
    GET  /api/health

Left out of this port: Khmer/English i18n, the Users admin page, Settings and the image cropper.
