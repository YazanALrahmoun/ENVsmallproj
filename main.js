const env = require('dotenv').config({path : './.env/s.env'})
const mysql = require('mysql2')
  let myLink ; 
async function main() {
  
    try {
    myLink = mysql.createConnection({
    host : process.env.localhost , 
    user : process.env.user , 
    password : process.env.password ,
    database : process.env.database01    })
    const [rows] = 
     myLink.query('insert into dds(name,last_name) values(?,?)' , ["yazan" , "Alrahmoun"]) 
    console.log("finish ...")
    await myLink.end()
    } catch (err) { 
      console.log(err)
    }
}
main()