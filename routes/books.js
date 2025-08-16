import { Router } from "express";
import {books} from "../utils/database.js";
import {resolveBookById} from "../utils/middleware.js";
import { bookValidationSchema } from "../utils/validationSchemas.js";
import { query, checkSchema, validationResult, matchedData} from "express-validator";


const router = Router();

router.get('/',query('filter').trim().escape().isIn(['title','author','genre','']),(req,res)=>{ // the endpoint is /api/books but they are written in the index and router files
    const result = validationResult(req);
    if(!result.isEmpty())
    {
        return res.status(400).json({error: result.array()});
    }
        const {filter,value} = req.query;
    if(!filter || !value)
       return res.status(200).json(books);
    const filteredBooks = books.filter((b) => b[filter].includes(value));
    res.status(200).json(filteredBooks);
});

router.get('/:id',resolveBookById,(req,res)=>{
    res.status(200).json(books[req.bookIndex]);   
});

router.post('/',checkSchema(bookValidationSchema),(req,res)=> {
    const result = validationResult(req);
    if(!result.isEmpty())
    {
        return res.status(400).json({error: result.array()});
    }
    const data = matchedData(req);
    const newBook = {id:books.length +1, ...data};
    books.push(newBook);
    res.status(201).json(newBook);
});

router.put('/:id',checkSchema(bookValidationSchema),resolveBookById,(req,res)=>{
    const result = validationResult(req);
    if(!result.isEmpty())
    {
        return res.status(400).json({errors: result.array()});
    }
    const data = matchedData(req);
    const updatedBook = {id:req.params.id, ...data};
    //const updatedBook = {id:req.params.id, ...req.body};
    books[req.bookIndex] = updatedBook;

    res.status(200).json(books[req.bookIndex]);
});

router.patch('/:id',resolveBookById,(req,res)=>{
    books[req.bookIndex] ={...books[req.bookIndex], ...req.body};
    res.status(200).json(books[req.bookIndex]);
});

router.delete('/:id',resolveBookById,(req,res)=>{
    books.splice(req.bookIndex,1);
    res.status(200).json(books);
});

export default router;

