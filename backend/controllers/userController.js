import express from "express"
import mongoose from "mongoose"
import {User} from "../models/userModel.js"

export const register = async(req,res) =>{
  try {
    const {name,email,address} = req.body;
    if(!name || !email || !address){
    return res.status(500).json({message:"all field Required"})
    }
    const userExisted = await User.findOne({email});
    if(userExisted){
      return res.json({message:"User already Register,Please Login"})
    };
    const userRegister = await User.create({name,email,address})
    return res.status(200).json(userRegister,{message:"User Registration succesFully"})
  } catch (error) {
    return res.status(500).json({message:error.message})
  }
};

export const allRegister = async(req,res) =>{
  try {
    const allRegister = await User.find({})
    if(!allRegister || allRegister.length === 0){
      return res.status(404).json({message:"Here is no register"});
    }
    return res.json(allRegister,{message:"all Registers are here"})
  } catch (error) {
    return res.status(500).json({message:error.message});
  }
}


export const registerId = async(req,res) =>{
  try {
    const userId = req.params.id
    const findId = await User.findById(userId);
    if(!userId || !findId){
      return res.status(404).json({message:"here is not id information"});
    }
    return res.json(findId,{message:"all Registers are here by id"})
  } catch (error) {
    return res.status(500).json({message:error.message});
  }
}
export const updateId = async(req,res) =>{
  try {
    const userId = req.params.id
    const findId = await User.findById(userId);
    if(!findId){
      return res.status(404).json({message:"here is not id registered"});
    }
    const updateUser = await User.findByIdAndUpdate(userId,req.body,{new:true})
    return res.status(200).json(updateUser,{message:"Updation succesFully"})
  } catch (error) {
    return res.status(500).json({message:error.message});
  }
}


export const deleteId = async(req,res) =>{
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if(!userId || !user){
      return res.status(404).json({message:"User Not Found"});
    }
    const deleteId = await User.findByIdAndDelete(userId)
    return res.status(200).json({message:"Delete succesFully"})

  } catch (error) {
    return res.status(500).json({message:error.message});
  }
}