import SampleQueue from "../queues/SampleQueue.js";

export default async function(name:string,payload:Record<string,unknown>,priority:number) { // 3rd param is priority (lower priority number means higher priority)

     await SampleQueue.add(name,payload,{priority}) // adding jobs to queue
     console.log("Successfuly added new job in Queue"); 

}