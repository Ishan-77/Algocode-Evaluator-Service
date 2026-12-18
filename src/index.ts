import express from "express"
import serverConfig from "./config/serverConfig.js";
import apiRouter from "./routes/index.js";
import SampleWorker from "./workers/SampleWorker.js";

import bullBoard from "./config/bullBoard.js";
import runPython from "./containers/runPythonDocker.js";

const app = express();

app.use(express.json()); // added this to see req body content 
app.use(express.urlencoded({ extended: true }));


app.use('/api',apiRouter)

app.use('/admin/queues',bullBoard.getRouter());


app.listen(serverConfig.PORT,()=> {
    console.log(`Server is running on PORT: ${serverConfig.PORT}`);

    SampleWorker('Sample Queue'); 



    

     //SampleQueueProducer('SampleJob', { 
      //  name:"Ishan-Purohit",
      //  company:"Munich",
      //  position: "SDE-7" 
    //},2);


    const code = "print(input())";

    runPython(code,"100")

   


    
    
})



