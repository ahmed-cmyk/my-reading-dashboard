import { createServerFn } from '@tanstack/react-start';
import { auth } from '../auth/auth';
import { SignupSchema } from '../dto/auth/signup.dto';
import { SigninSchema } from '../dto/auth/signin.dto';
import { usernameCheckSchema } from '../dto/auth/usernameCheck.dto';

export const signUp = createServerFn({ method: 'POST' })
    .inputValidator(SignupSchema.parse)
    .handler(async ({ data }) => {
        return await auth.api.signUpEmail({
            body: {
                name: data.name,
                username: data.username,
                email: data.email,
                password: data.password,
            },
        });
    });

export const signIn = createServerFn({ method: 'POST' })
    .inputValidator(SigninSchema.parse)
    .handler(async ({ data }) => {
        return await auth.api.signInUsername({
            body: {
                username: data.username,
                password: data.password,
            },
        });
    })

export const isUsernameAvailable = createServerFn({ method: 'POST' })
    .inputValidator(usernameCheckSchema.parse)
    .handler(async ({ data }) => {
        return await auth.api.isUsernameAvailable({
            body: {
                username: data.username,
            },
        });
    });