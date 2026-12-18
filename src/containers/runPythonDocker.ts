

import createContainer from './containerFactory.js';
import { PYTHON_IMAGE } from '../utils/constants.js';
import decodeDockerStream from './dockerHelper.js';


async function runPython(code:string, inputTestCase:string) {

    const rawBuffer: Buffer[] = [];

   // const pythonContainer = await createContainer(PYTHON_IMAGE,['python3', '-c', code, 'stty -echo'])
   let runCommand = `echo '${code.replace(/'/g,`'\\"`)}' > test.py && echo '${inputTestCase.replace(/'/g,`'\\"`)}' | python3 test.py`;
    const pythonContainer = await createContainer(PYTHON_IMAGE,['/bin/sh','-c',runCommand])

    await pythonContainer.start(); // starting the corresponding docker container

    console.log("---Started DOCKER container----")


    const loggerStream  = await pythonContainer.logs({
        follow:true, // streamed if false, then buffer
        stderr:true,
        stdout:true,
        timestamps:false
    })

    // attach events on the stream objects to start and stop reading

    loggerStream.on('data',(chunk)=> {
        rawBuffer.push(chunk)
    })
    await new Promise((res)=> {
        loggerStream.on('end',()=> {
        console.log(rawBuffer)

        const completeBuffer = Buffer.concat(rawBuffer)
        const decodedStream = decodeDockerStream(completeBuffer)

        console.log(decodedStream)
        res(decodedStream)
    });
        
    });
    

    await pythonContainer.remove()


}

export default runPython;