import { Job, Worker } from "bullmq";
import SampleJob from "../jobs/SampleJob.js";
import redisConnection from "../config/redisConfig.js";

export default function SampleWorker(queueName:string) {

     new Worker(queueName, async (job:Job) => {

        console.log("Worker kicking in....");

        if(job.name ==='SampleJob') {
            const sampleJobInstance = new SampleJob(job.data)

             sampleJobInstance.handle(job);
        }

    },
    {
        connection:redisConnection
    }

)



}



