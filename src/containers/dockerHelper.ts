import type dockerStreamOutput from "../types/dockerStreamOutput.js";
import { HEADER_SIZE } from "../utils/constants.js";

 export default function decodeDockerStream(buffer:Buffer) : dockerStreamOutput  {

    let offset = 0 // keeps track of current position in the buffer while parsing

     // output will store accumulated stdout and err as strings
    const output:dockerStreamOutput = {stdout:'',stderr:''}

    while (offset < buffer.length) {

        const typeofStream = buffer[offset] // channel is read from buffer and has value of type of stream


        // length variable holds length of value, we will read  this variable on an offset of 4 bytes from start of chunk
        const length = buffer.readUInt32BE(offset+4);

        // as now we have read header, we now can move towards value of chunk

        offset+=HEADER_SIZE

        if(typeofStream===1) { // stdout 
         output.stdout +=buffer.toString('utf-8',offset,offset+length)
        }
        else if(typeofStream===2) { // stderr
         output.stderr +=buffer.toString('utf-8',offset,offset+length)
        }

        offset+=length // move offset to next chunk

    }
    return output




}