import dotenv from 'dotenv';

export async function getEnvironmentCredentials() {
    const environmentSetUp = "Environment Variable";
    const filename = process.env.envFilename;
    console.log(filename);
    dotenv.config({path : `config/${filename}.env`});
    const email = process.env.EMAIL as string;
    const password = process.env.PASSWORD as string;
    console.log("Email :" + process.env.EMAIL);
    console.log("Password :" + process.env.PASSWORD);
    // Return both values together
    return { email, password };
    }