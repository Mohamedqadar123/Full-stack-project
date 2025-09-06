const path=require('path')
const express=require('express');
const cors=require('cors')
const app= express();
const PORT=8080;
const db=require('./data/data')
app.use(cors({
    origin:['http://localhost:5173','http://localhost:5174'],
    methods:['GET','POST'],
    allowedHeaders:['Content-Type']
}))
app.use(express.json())

console.log('Data base connection pool is ready')

app.post('/api/posts',async (req,res)=>{
    const {title,content}=req.body;
    const query='INSERT INTO posts (title,content) VALUES (?,?)';
    try{
         const [result]=await db.query(query,[title,content]);
         res.status(201).json({id:result.insertId,title,content})
         }catch(err){
            res.status(500).send(err)
         }
   
})
// To get the data use this api
app.get('/api/posts',async (req,res)=>{
    try{
        const [results]=await db.query('SELECT * FROM posts');
        res.json(results)
    }catch(err){
        res.status(500).send(err)
    }
    
    
})
app.use(express.static(path.join(__dirname,'../react-fullstack','dist')))
app.get('/*\w',(req,res)=>{
    res.sendFile(path.join(__dirname,'react-fullstack','dist','index.html'))
})

app.listen(PORT,()=>{
    console.log(`server is running at port ${PORT}` );
})