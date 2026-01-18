import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class AuthService {
    filePath = path.join(process.cwd(),'src/data', 'data.json');
    async Auth(user:any){
      const u=await this.findUser(user.email,user.password);
      if(u){
        return{
          success:"true",
          message:"login successfly",
          user: u  
        }
      } 
      else{
        return{
          success:"false",
          message:"login failed"
        }
      }
  
  }

  async findUser(email,password){
      const data = await fs.readFile(this.filePath, 'utf-8');
      const db=JSON.parse(data);
      return db.users.find((u)=>u.password===password && u.email===email);
      
  }

}


