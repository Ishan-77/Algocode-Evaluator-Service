import Docker from 'dockerode'

async function createContainer(imageName:string,cmdExecutable:string[]) {

    const docker = new Docker();

    const container = await docker.createContainer({
        Image:imageName,
        Cmd:cmdExecutable,
        AttachStdin:true, //  enable input stream
        AttachStderr:true, //  enable error stream
        AttachStdout:true,   //  enable output stream
        Tty:false,
        OpenStdin:true // keep the input stream open even when no interaction

    })

    return container



}

export default createContainer