import { Job } from "bullmq";


import type { IJob } from "../types/JobDefination.js";

 export default class SampleJob implements IJob {

    name:string;
    payload  : Record<string, unknown>;

    constructor(payload:Record<string,unknown>) {
        this.name = this.constructor.name;
        this.payload = payload;


    }
 handle = (job?:Job) : void => {
    console.log("Job Handler called");
    if(job) {
        console.log("Name, ID, payload(Data):",job.name,job.id,job.data);
    }
 }

   failed = (job?:Job) : void  => {
    console.log("Job Failed",job?.id);
   }



    

}