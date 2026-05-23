//
const router = {
  /**
  *
  * @param
  *
  * @return
  */
  create: async function (c: any): any
  {
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      const req = await c.req.json();
console.log(req);
      if (req) {
        const sql = `
        INSERT INTO TaskItem ( title, content, projectId, complete,
          status, userId,
          start_date)
        VALUES('${req.title}', '${req.content}', ${req.projectId},
        datetime('${req.complete}', 'localtime'), 
        '${req.status}',
        ${req.userId},
        datetime('${req.start_date}', 'localtime')
        );
        `;
//console.log(sql);
        const resulte = await c.env.DB.prepare(sql).run();
//console.log(resulte);
        if(resulte.success !== true) {
          console.error("Error, /create");
          throw new Error('Error , create');
        }
      }            
      retObj.ret = 200;
      return retObj;
      //return Response.json({ret: "OK", data: req});
    } catch (e) {
      console.error(e);
      return retObj;
    } 
  }, 
  /**
  *
  * @param
  *
  * @return
  */ 
  delete: async function (c: any): any
  {
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      const req = await c.req.json();
console.log(req);
      if (req) {
        const sql = `
        DELETE FROM TaskItem WHERE id = ${req.id}
        `;
console.log(sql);
        const resulte = await c.env.DB.prepare(sql).run();
//console.log(resulte);
        if(resulte.success !== true) {
          console.error("Error, delete");
          throw new Error('Error , delete');
        }      
      }
      retObj.ret = 200;
      return retObj;      
    } catch (e) {
      console.error(e);
      return retObj;
    } 
  },
  /**
  *
  * @param
  *
  * @return
  */ 
  update: async function (c: any): any
  {
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      const req = await c.req.json();
console.log(req);
      if (req) {
        const sql = `
        UPDATE TaskItem 
        SET title = '${req.title}',
        content='${req.content}',
        complete = datetime('${req.complete}', 'localtime'),
        start_date = datetime('${req.start_date}', 'localtime'),
        status = '${req.status}'
        WHERE id = ${req.id}
        `;
        console.log(sql);
        const resulte = await c.env.DB.prepare(sql).run();
        if(resulte.success !== true) {
          console.error("Error, update");
          throw new Error('Error , update');
        }           
      }             
      retObj.ret = 200;
      retObj.data = "";
      return retObj;     
    } catch (e) {
      console.error(e);
      return retObj;
    } 
  },
  /**
  *
  * @param
  *
  * @return
  */
  get: async function (req: any, res: any, env: any): Promise<Response>
  {
//    console.log(req);
    let item = {};
    let result: any = {}; 
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      if (req) {
        const sql = `
        SELECT * FROM TaskItem
        WHERE id = ${req.id}
        `;        
        result = await env.DB.prepare(sql).all();
//console.log(result.results);
        if(result.results.length < 1) {
          console.error("Error, results.length < 1");
          throw new Error('Error , get');
        }
        item = result.results[0];
      }      
      return Response.json({ret: "OK", data: item});
    } catch (e) {
      console.error(e);
      return Response.json(retObj);
    } 
  }, 
  /**
  *
  * @param
  *
  * @return
  */ 
  get_list: async function (c: any): any
  {
    let resulte: any = [];
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      const req = await c.req.json();
console.log(req);

      let result: any = {};  
      if (req) {
        const sql = `
        SELECT * FROM TaskItem
        WHERE projectId = ${req.projectId}
        ORDER BY id DESC
        `;  
console.log(sql);
        resulte = await c.env.DB.prepare(sql).all();
        //console.log(resulte);
        if(resulte.length < 1) {
          console.error("Error, results.length < 1");
          throw new Error('Error , get');
        }              
      }      
      retObj.ret = 200;
      retObj.data = resulte.results;
      return retObj;
    } catch (e) {
      console.error(e);
      return retObj;
    } 
  },   
  /**
  *
  * @param
  *
  * @return
  */ 
  search: async function (req: any, res: any, env: any): Promise<Response>
  {
//    console.log(req);
    let resulte: any = [];
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      let result: any = {};  
      if (req) {
        const sql = `
        SELECT * FROM TaskItem
        WHERE projectId = ${req.projectId}
        AND title like '%${req.seachKey}%'
        ORDER BY id DESC
        `;  
console.log(sql);
        resulte = await env.DB.prepare(sql).all();
        //console.log(resulte);
        if(resulte.length < 1) {
          console.error("Error, results.length < 1");
          throw new Error('Error , get');
        }              
      }           
      return Response.json({ret: "OK", data: resulte.results});
    } catch (e) {
      console.error(e);
      return Response.json(retObj);
    } 
  },  
}
export default router;
