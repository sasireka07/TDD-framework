import{Client} from'pg';
import config from '../config/config.json' with {type:'json'};
import {top10HorrorMovies} from '../queries/queries';
class DBCommons{
    
    async getData(query:string): Promise<Array<Object>>{

//create an instance of 

        //Create an instance config to connect DB
        await dbConfig.connect();
        const data =await dbConfig.query(query);
        await dbConfig.end();
        
return data.rows;
        }
        
    }
    let obj=new DBCommons();
    let dbData=await obj.getData(top10HorrorMovies);
    console.log(dbData);    
