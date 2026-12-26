import express from "express";

const app=express();

app.get("/",(req,res)=>{
    res.status(200).json({message:"Hello bhai docker chla rha ahu"});
});

app.get("/api/data",(req,res)=>{
    const data={
      id:1,
      name:"John Doe",
      description:"This is a sample data from backend"
    }
    res.status(200).json(data);
})

export default app;

