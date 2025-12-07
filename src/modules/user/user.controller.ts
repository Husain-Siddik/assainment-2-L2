
import { Request, Response} from "express";
import { userServices } from "./user.services";

const createuser = async (req: Request, res: Response) => {

  const { name,email,password,phone,role } = req.body

  try {
    const result = await userServices.createuser(name,email,password,phone,role);
    const createduser=result.rows[0]

    delete createduser.password
    
    res.status(201).json({
      "success": true,
      "message": "User registered successfully",
      "data": createduser
    })


  } catch (error: any) {
    res.status(500).json({
      "success": false,
      "message": error.message,
    })

  }

}

const getAlluser = async (req: Request, res: Response) => {

  try {

    const result = await userServices.getAllUser()

    res.status(200).json({
      "success": true,
      "message": "Users retrieved successfully",
      "data": result.rows
    })

  } catch (error: any) {
    res.status(500).json({
      "success": false,
      "message": error.message,
    })
  }

}

const getSingeluser = async (req: Request, res: Response) => {
  try {

    const result = await userServices.getSingelUser(req.params.userId as String)

    if (result.rows.length == 0) {
      res.status(200).json({
        "success": false,
        "message": "User not found ",

      })
    } else {
      res.status(200).json({
        "success": true,
        "message": "User retrieved successfully",
        "data": result.rows[0]
      })
    }


  } catch (error: any) {
    res.status(500).json({
      "success": false,
      "message": error.message,
    })
  }

}


const updateUser =  async (req: Request, res: Response) => {
  try {

    const { name, email,phone,role } = req.body;

    const result = await userServices.updateUser(name, email ,phone,role,req.params.userId!)

    if (result.rows.length == 0) {
      res.status(200).json({
        "success": false,
        "message": "User not found ",

      })
    } else {
      res.status(200).json({
        "success": true,
        "message": "User updateed successfully",
        "data": result.rows[0]
      })
    }


  } catch (error: any) {
    res.status(500).json({
      "success": false,
      "message": error.message,
    })
  }

}

const deleteuser =  async (req: Request, res: Response) => {
  try {

    const result = await userServices.deleteUser(req.params.userId!)

    if (result.rowCount == 0) {
      res.status(200).json({
        "success": false,
        "message": "User not found ",

      })
    } else {
      res.status(200).json({
        "success": true,
        "message": "User deleted successfully",
        
      })
    }


  } catch (error: any) {
    res.status(500).json({
      "success": false,
      "message": error.message,
    })
  }

}


export const usercontrollers = {
    getAlluser,
    createuser,
    getSingeluser,
    updateUser,
    deleteuser
}