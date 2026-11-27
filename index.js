//pm[ort json server]
const jsonServer=require('json-server')
//create server for resume builder using json server
const rbServer=jsonServer.create()
//enable route to db.json
const router=jsonServer.router('db.json')
//create middleware used ny json server
const middleware=jsonServer.defaults()

//port

const PORT=3000

//use middleware
rbServer.use(middleware)
//use router
rbServer.use(router)

//

rbServer.listen(PORT,()=>{
    console.log(`Resume SERVER started running at PORT: ${PORT}... and waiting for client request!!!`);
    
})