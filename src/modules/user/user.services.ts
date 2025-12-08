

import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const createuser = async (name:string,email:string,password:string,phone:string,role:string) => {

    const haspass = await bcrypt.hash(password,10)

    const result = await pool.query(`
        INSERT INTO users(name,email,password,phone,role) VALUES($1,$2,$3,$4,$5) RETURNING *
         `, [name, email,haspass,phone,role])

    
    return result     

}

const getAllUser = async () => {

    const result = await pool.query(`
      SELECT * FROM users
      `)
    return result

}

const getSingelUser = async (id : String|number) =>{

    const result =  await pool.query(`SELECT * FROM users WHERE id = $1`, [id])

    return result
}

const updateUser =async (name:string,email:string,phone:string,role:string,id:string )=>{

    const result = await pool.query(`
        UPDATE users SET name=$1,email=$2,
        phone=$3, role=$4
        WHERE id=$5 RETURNING *`, [name,email,phone,role,id])

    return result

}

const getUserByEmail =async (email:string)=>{

    const result = await pool.query(`SELECT * FROM users WHERE email= $1`,[email])
    
    return result

}

const deleteUser = async (id :String)=>{

    const result = await pool.query(`DELETE  FROM users WHERE id = $1`, [id])

    return result 

}


export const userServices = {
    getAllUser,
    createuser,
    getSingelUser,
    updateUser,
    deleteUser,
    getUserByEmail
}