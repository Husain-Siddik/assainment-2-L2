import  bcrypt  from 'bcryptjs';
import { pool } from "../../config/db"
import jwt  from  'jsonwebtoken';
import config from '../../config';

const singin =async (email:string,password :string) =>{

    const result = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `,[email])

    if (result.rows.length == 0 ) {
       return null 
    }

    const user = result.rows[0]

    const match = await bcrypt.compare(password,user.password)

    if(!match){
        return false 
    }

    const secret=config.JWT_SECRET

    const token  =  jwt.sign(
        {name : user.name, email:user.email ,role:user.role},
        secret as string,
        { expiresIn: '10h' }

    )
//*password remove from userdata
    delete user.password
      

    return {token,user  }
    

}


export const authServices = {
    singin
}