import express, { Request, Response } from "express";       //express = main framework for building APIs and servers in Node.js
import cors from "cors";

const app = express();      //express() creates an application object (your server).
const PORT = 5000;           //the port number where your server will listen for requests.

// Middleware: "Functions that run before your routes"
app.use(cors());        //cors() → allows cross-origin requests (so your frontend can talk to backend).
app.use(express.json());

// Test route:
// GET REQUEST= when client wants to fetch data like loading the facebook feed 
app.get("/", (req: Request, res: Response) => {     //app.get("/") → defines a GET route at /.
  res.json({ message: "Backend is running 🚀" });       //sends back json data to the client
});

// Start server
app.listen(PORT, () => {            //app.listen(PORT) → starts the server and listens for requests on port 5000.
  console.log(`Server running on port ${PORT}`);
});

//Creating first API route:
app.get("/users" , (req:Request , res:Response)=>{
    const users = [
        {id:1 , name:"ayan"},
        {id:2 , name: "yoyo"},
        {name: "kdwmkwmdkwm"}
    ];
    res.json(users)
})


// POST REQUEST = used when client sends data like login credentials
app.post("/login" , (req:Request , res:Response)=>{   //app.post creates a POST route at login: meaning my backend will only response when someone will send  aPOST request to http://localhost:5000/login
  const {email,password} = req.body;    //req is everything client sends and body is the data of the client like if client entered email: "admin123@gmail.com" then the req.body.email = admin123@gmail.com
  // above line is destructuring in which email and password is being pulled out from req.boy

  if (email === "admin@test.com" && password === "1234") {
    res.json({success : true , message : "Login Successful"})   //success and message are keys of JSON
  }else{
    res.status(401).json({success: false , message: "Invalid Credentials"})   //401= unauthorized(failed login code)
  }
})


// Steps for creating backend:
// create a folder >> cmd >> npm init -y >> 
// npm install express cors 
//  npm install -D typescript ts-node-dev @types/node @types/express >>
// npx tsc --init
// create a folder named src in that folder an then create a file server.ts

// Add script in package.json:
// "scripts": {
//   "dev": "ts-node-dev src/server.ts"
// }

// npm run dev
// Make sure you have "type": "module" in your package.json:
// these settings should remain in tsconfig.json:
// {
//   "compilerOptions": {
//     "target": "ES2020",
//     "module": "NodeNext",
//     "moduleResolution": "NodeNext",
//     "esModuleInterop": true,
//     "strict": true,
//     "skipLibCheck": true
//   }
// }
// Remove "verbatimModuleSyntax": true from tsconfig.json





// we have used JSON because:
// when used JSON, you are telling the website/program as well with the client that whether the client is loggedin or the credentials the client has put are invalid? in a more structured manner(keys(success and message))