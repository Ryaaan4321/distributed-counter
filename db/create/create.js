import clientDb from "../conn.mjs"
export async function createUserCollection(){
    await clientDb.createCollection("users",{
        validator:{
            $jsonSchema:{
                BSONType:"object",
                required:["email"],
                properties:{
                    email:{
                        BSONType:"string",
                        description:"must be a string"
                    },
                    name:{
                        BSONType:"string",
                        description:"must be a string"
                    }
                }
            }
        }
    });
    console.log("the user is added to the db");
}
