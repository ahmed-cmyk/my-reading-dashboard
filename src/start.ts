import { createStart } from "@tanstack/react-start";
import authMiddleware from "./server/middleware/authMiddleware";

export const startInstance = createStart(() => {
    return {
        requestMiddleware: [authMiddleware],
    }
});