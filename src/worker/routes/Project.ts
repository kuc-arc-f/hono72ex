//
const router = {
  /**
  * create
  * @param
  *
  * @return
  */
// create: async function (req: any, res: any, env: any): Promise<Response>
  create: async function (body, DB): Promise<Response>
  {
    const retObj = {ret: 500, data: [], message: ''}
    console.log(body);
    try{
      if (body) {
        const sql = `
        INSERT INTO Project ( name,  InveiteCode, userId)
        VALUES('${body.name}', '${body.InveiteCode}', 0);
        `;
//console.log(sql);
        const resulte = await DB.prepare(sql).run();
        if(resulte.success !== true) {
          console.error("Error, /create");
          throw new Error('Error , create');
        }
      }
      return {ret: 200, data: body};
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
        DELETE FROM Project WHERE id = ${req.id}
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
//      return Response.json({ret: "OK", data: req});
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
  update: async function (req: any, res: any, env: any): Promise<Response>
  {
  //    console.log("#test.update");
console.log(req);
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      if (req) {
        const sql = `
        UPDATE Project 
        SET name = '${req.name}', InveiteCode = '${req.InveiteCode}'
        WHERE id = ${req.id}
        `;
        console.log(sql);
        const resulte = await env.DB.prepare(sql).run();
        if(resulte.success !== true) {
          console.error("Error, update");
          throw new Error('Error , update');
        }           
      }                
      return Response.json({ret: "OK", data: req});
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
  get: async function (req: any, res: any, env: any): Promise<Response>
  {
//    console.log(req);
    let item = {};
    let result: any = {}; 
    const retObj = {ret: "NG", data: [], message: ''}
    try{
      if (req) {
        const sql = `
        SELECT * FROM Project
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
    const retObj = {ret: 500, data: [], message: ''}
    //const resulte = await projectRouter.create(body, c.env.DB);

//    console.log(req);
    let resulte: any = [];
    try{
    const req = await c.req.json();
      let result: any = {};  
      if (req) {
        const sql = `
        SELECT * FROM Project
        ORDER BY id DESC
        `;  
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
        SELECT * FROM Project
        WHERE name like '%${req.seachKey}%'
        ORDER BY id DESC
        `;  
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
