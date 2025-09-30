import { Elysia } from 'elysia'
import { openapi } from '@elysiajs/openapi'
import { opentelemetry } from '@elysiajs/opentelemetry'
import { staticPlugin } from '@elysiajs/static'

import { note } from './note'
import { user } from './user'

const app = new Elysia()
    .use(opentelemetry())
    .use(openapi())
    .use(staticPlugin({
        assets: "public",
        prefix: "/static",
    }))
    .onError(({ error, code }) => {
        if (code === 'NOT_FOUND') return 'Not Found :('

        console.error(error)
    })
    .get('/', ({ set }) => {
        set.headers['content-type'] = 'text/html; charset=utf-8'
        return Bun.file('./public/index.html')
    })
    .get('/api', () => ({
        message: 'Welcome to Simtek API!',
        endpoints: {
            notes: '/note',
            users: '/user',
            documentation: '/swagger'
        }
    }))
    .onAfterHandle(({ response, set }) => {
        if (typeof response === 'object') {
            set.headers['content-type'] = 'application/json; charset=utf-8'
        }
    })
    .use(user)
    .use(note)
    .listen(3000)