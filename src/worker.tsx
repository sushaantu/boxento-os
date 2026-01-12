import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files from dist
app.use('/*', serveStatic({ root: './' }))

// API routes for interactive demos
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Demo API endpoints can be added here
app.get('/api/demo/:widget', (c) => {
  const widget = c.req.param('widget')
  return c.json({
    widget,
    message: `Demo data for ${widget} widget`,
    sizes: ['icon', 'small', 'medium', 'large', 'app']
  })
})

export default app
