const Book = require("./book.model");

const postABook=async(req,res)=>{
    try{
        const newBook=await Book({...req.body});
        await newBook.save();
        res.status(200).send({message:"Book posted succesfully",book:newBook})

    }catch(error){
        console.error("Error creating book",error);
        res.status(500).send({message:"Error creating book"})

    }
    
}

const getAllBooks=async(req,res)=>{
    try{
        const newBook=await Book.find().sort({createdAt:-1});
        res.status(200).send({message:"Books fetched succesfully",book:newBook})

    }catch(error){
        console.error("Error fetching books",error);
        res.status(500).send({message:"Error fetching book"})

    }
    
}

module.exports={postABook,getAllBooks}