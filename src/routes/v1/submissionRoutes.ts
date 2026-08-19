import express from "express";
import { addSubmission } from "../../controllers/SubmissionController.js";
import { validate } from "../../validators/CreateSubmissionValidator.js";
import { createSubmissionZodSchema } from "../../dtos/CreateSubmissionDTO.js";


const submissionRouter = express.Router();

submissionRouter.post('/', validate(createSubmissionZodSchema),addSubmission)

export default submissionRouter;