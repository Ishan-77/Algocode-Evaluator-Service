
import type { NextFunction, Request, Response } from "express";
import {type ZodSchema} from "zod";


export const validate = (schema:ZodSchema<any> ) => (req:Request,res:Response, next:NextFunction) => {

    try{

        const result = schema.parse(req.body)

        req.body = result;

        next(); // calls the controller

    }catch(error) {

        return res.status(400).json({
            success:false,
            error,
            data:{},
            message:"Invalid submission data"
        })

    }

}

