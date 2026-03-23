
# Steps to setup the Typescript Express Project:

npm init-y

npm i -D typescript
npm i concurrently 

tsc --init  // tsconfig.json file creation

Run Scripts from package.json

   {
    "build": "npx tsc",
    "watch": "npx tsc -w",
    "prestart": "npm run build",
    "start": "npx nodemon dist/index.js",
    "dev": "concurrently --kill-others \"npm run watch\" \"npm run start\""
  }

Start Server: npm run dev





