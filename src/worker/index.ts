import { Hono } from "hono";
const app = new Hono<{ Bindings: Env }>();
//import testRouter from './routes/test';
import projectRouter from './routes/Project';
import taskItemRouter from './routes/TaskItem';

app.get("/api/", (c) => c.json({ name: "Cloudflare" }));

app.post('/api/project/create', async (c) => { 
    const body = await c.req.json();
    const resulte = await projectRouter.create(body, c.env.DB);
    return c.json(resulte);
});

app.post('/api/project/list', async (c) => { 
    const resulte = await projectRouter.get_list(c);
    return c.json(resulte);
});

app.post('/api/project/delete', async (c) => { 
    const resulte = await projectRouter.delete(c);
    return c.json(resulte);
});

app.post('/api/task_item/create', async (c) => { 
    const resulte = await taskItemRouter.create(c);
    return c.json(resulte);
});
app.post('/api/task_item/delete', async (c) => { 
    const resulte = await taskItemRouter.delete(c);
    return c.json(resulte);
});
app.post('/api/task_item/list', async (c) => { 
    const resulte = await taskItemRouter.get_list(c);
    return c.json(resulte);
});
app.post('/api/task_item/update', async (c) => { 
    const resulte = await taskItemRouter.update(c);
    return c.json(resulte);
});

export default app;
