import SampleQueue from "../queues/SampleQueue.js";

export default async function(name:string,payload:Record<string,unknown>) {

     await SampleQueue.add(name,payload) // adding jobs to queue
     console.log("Successfuly added new job in Queue"); 

}