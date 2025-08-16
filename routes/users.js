import {users} from "../utils/database.js";
import {Router} from "express";
import { resolveUserById } from "../utils/middleware.js";
import { userValidationSchema } from "../utils/validationSchemas.js";
import { query, checkSchema, matchedData, validationResult } from "express-validator";

const router = Router();

router.get('/',query("filter").trim().escape().isIn(['name','age','']),(req,res)=>{ //path is /api/users
    const result = validationResult(req);
    // if(!result.isEmpty())
    // {
    //    return res.status(400).json({error: result.array()})
    // }

    const {
        query:{filter,value}
    } = req;
    if(!filter || ! value)
    {   
        return res.status(200).json(users);    
    }
    const filteredUsers = users.filter((u)=> u[filter].includes(value));
    res.status(200).json(filteredUsers);
});

router.get('/:id',resolveUserById,(req,res)=>{
    res.status(200).json(users[req.userIndex]);
});

router.post('/',checkSchema(userValidationSchema),(req,res)=> {
    const result = validationResult(req);
    if(!result.isEmpty())
    {
        return res.status(400).json({error: result.array()});
    }
    const data = matchedData(req);
    const newUser = {id: users.length + 1, ...data};
    users.push(newUser);
    res.status(201).json(newUser);
});

router.put('/:id',checkSchema(userValidationSchema),resolveUserById,(req,res)=>{
    const result = validationResult(req);
    if(!result.isEmpty())
    {
        return res.status(400).json({error: result.array()});
    }
    const data = matchedData(req);
    users[req.userIndex] = {id:req.params.id, ...data};
    res.status(200).json(users[req.userIndex]);
});

router.patch('/:id',resolveUserById,(req,res)=>{
    users[req.userIndex] = {...users[req.userIndex], ...req.body};
    res.status(200).json(users[req.userIndex]);
});

router.delete('/:id',resolveUserById,(req,res)=>{
    users.splice(req.userIndex,1);
    res.status(200).json(users);
});
export default router;