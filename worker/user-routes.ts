import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, ChatBoardEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
import { AnalyticsEntity } from "./analytics-entity";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'CF Workers Demo' }}));
  // CORE ANALYTICS
  app.get('/api/analytics/dashboard', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const stats = await entity.getDashboardStats();
    return ok(c, stats);
  });
  app.get('/api/analytics/realtime', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const stats = await entity.getRealTimeStats();
    return ok(c, stats);
  });
  app.get('/api/analytics/recordings', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const recordings = await entity.getRecordings();
    return ok(c, recordings);
  });
  app.get('/api/analytics/heatmaps/:pageId', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const data = await entity.getHeatmapData(c.req.param('pageId'));
    return ok(c, data);
  });
  // SEO & COMPETITOR INTELLIGENCE
  app.get('/api/seo/core', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const stats = await entity.getSeoStats();
    return ok(c, stats);
  });
  app.get('/api/seo/domains', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const data = await entity.getDomainAnalytics();
    return ok(c, data);
  });
  app.get('/api/seo/competitors', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const data = await entity.getCompetitorStats();
    return ok(c, data);
  });
  app.get('/api/seo/keywords', async (c) => {
    const entity = new AnalyticsEntity(c.env, "global");
    const data = await entity.getKeywordsSerp();
    return ok(c, data);
  });
  // USERS
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await UserEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/users', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name?.trim()) return bad(c, 'name required');
    return ok(c, await UserEntity.create(c.env, { id: crypto.randomUUID(), name: name.trim() }));
  });
  // CHATS
  app.get('/api/chats', async (c) => {
    await ChatBoardEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ChatBoardEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/chats', async (c) => {
    const { title } = (await c.req.json()) as { title?: string };
    if (!title?.trim()) return bad(c, 'title required');
    const created = await ChatBoardEntity.create(c.env, { id: crypto.randomUUID(), title: title.trim(), messages: [] });
    return ok(c, { id: created.id, title: created.title });
  });
  app.get('/api/chats/:chatId/messages', async (c) => {
    const chat = new ChatBoardEntity(c.env, c.req.param('chatId'));
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.listMessages());
  });
  app.post('/api/chats/:chatId/messages', async (c) => {
    const chatId = c.req.param('chatId');
    const { userId, text } = (await c.req.json()) as { userId?: string; text?: string };
    if (!isStr(userId) || !text?.trim()) return bad(c, 'userId and text required');
    const chat = new ChatBoardEntity(c.env, chatId);
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.sendMessage(userId, text.trim()));
  });
  app.delete('/api/users/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await UserEntity.delete(c.env, c.req.param('id')) }));
  app.delete('/api/chats/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await ChatBoardEntity.delete(c.env, c.req.param('id')) }));
}