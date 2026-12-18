import type { Request, Response } from "express";
import type { CreateSubmissionDTO } from "../dtos/CreateSubmissionDTO.js";


export function  addSubmission(req:Request,res:Response) {
    const submissionDTO = req.body as CreateSubmissionDTO;

    console.log("SUBMISSION DTO",submissionDTO);

    // todos validate using ZOD

    return res.status(201).json({
        success:true,
        error:{},
        message:"Submission successfull ",
        data:submissionDTO 
    })
}