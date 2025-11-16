import { createMiddleware } from "@tanstack/react-start";
import { auth } from "../auth/auth";

const PUBLIC_PATHS = ['/', 'auth/login', 'auth/signup'];

const authMiddleware = createMiddleware().server(
    async ({ next, request }) => {
        const url = new URL(request.url);

        if (PUBLIC_PATHS.includes(url.pathname)) {
            return next();
        }

        const session = await auth.api.getSession({
            headers: request.headers
        });

        if (!session) {
            throw new Error('Unauthorized');
        }

        return next({
            context: {
                user: {
                    id: session?.user?.id,
                    name: session?.user?.name,
                    email: session?.user?.email,
                },
            },
        });
    }
)

export default authMiddleware;