import { Job } from "bullmq";


import type { IJob } from "../types/JobDefination.js";

 export default class SampleJob implements IJob {

    name:string;
    payload: Record<string, unknown>;

    constructor(payload:Record<string,unknown>) {
        this.name = this.constructor.name;
        this.payload = payload;


    }
 handle = () : void => {
    console.log("Job Handler called");
 }

   failed = (job?:Job) : void  => {
    console.log("Job Failed",job?.id);
   }



    

}