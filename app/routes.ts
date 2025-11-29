import { type RouteConfig, index, route } from "@react-router/dev/routes";

/**
 * Route configuration for the application.
 * Defines the mapping between URL paths and route modules.
 */
export default [
    index("routes/home.tsx"),
    route('/auth', 'routes/auth.tsx'),
    route('/upload', 'routes/upload.tsx'),
    route('/resume/:id', 'routes/resume.tsx'),
    route('/wipe', 'routes/wipe.tsx'),
] satisfies RouteConfig;
