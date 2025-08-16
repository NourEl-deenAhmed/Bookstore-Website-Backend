import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import 'dotenv/config';
import routes from "./routes/router.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use(express.static(path.join(__dirname,'pages')));
app.use("/api",routes);







app.use((req,res,next)=>{
    res.status(404);
    res.sendFile(path.join(__dirname,'pages','notfound.html'));
    // next(); you shouldn't call next after sendFile, 
    // This leads to "Cannot set headers after they are sent" errors
    // 404 handlers should be the LAST middleware in your chain

});


app.listen(port,()=>{
    console.log(`Running on Port: ${port}`)
});