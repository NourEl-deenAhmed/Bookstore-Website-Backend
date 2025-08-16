import { books, users } from "./database.js";

export const resolveBookById = (req,res,next)=> {
    const ParsedId = parseInt(req.params.id);
    if(isNaN(ParsedId))
    {
        return res.status(404).json({msg: "A book id should be a number"});
    }
    const bookIndex = books.findIndex((b)=> b.id ===ParsedId);
    if(bookIndex === -1)
    {
        return res.status(404).json({msg: "book not found"});
    }
        req.bookIndex = bookIndex;
        next();
}

export const resolveUserById = (req,res,next)=> {
    const ParsedId = parseInt(req.params.id);
    if(isNaN(ParsedId))
        return res.status(404).json({msg: "A user id should be a number"});
    const userIndex = users.findIndex((u)=> u.id===ParsedId);
    if(userIndex === -1)
        return res.status(404).json({msg: "user not found"});
    req.userIndex = userIndex;
    next();
}

