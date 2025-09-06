const mysql=require('mysql2');
const pool=mysql.createPool({
    host:'localhost',
    user:'root',
    password:'Moha@123',
    database:'blog_post'

})


module.exports=pool.promise();