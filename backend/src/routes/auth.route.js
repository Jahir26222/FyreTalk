import express, { Router } from "express";

const router = express.Router();

router.get("/signup", (req,res)=>{
    res.send("signUp EndPoint");
})
router.get("/login", (req,res)=>{
    res.send("login EndPoint");
})
router.get("/logout", (req,res)=>{
    res.send("Logout EndPoint");
})

export default router;