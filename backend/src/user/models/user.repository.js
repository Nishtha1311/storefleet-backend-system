import UserModel from "./user.schema.js";
import mongoose from "mongoose";
import { ObjectId } from "mongoose";

export const createNewUserRepo = async (user) => {
  return await new UserModel(user).save();
};

export const findUserRepo = async (factor, withPassword = false) => {
  if (withPassword) return await UserModel.findOne(factor).select("+password");
  else return await UserModel.findOne(factor);
};

export const findUserForPasswordResetRepo = async (hashtoken) => {
  return await UserModel.findOne({
    resetPasswordToken: hashtoken,
    resetPasswordExpire: { $gt: Date.now() },
  });
};

export const updateUserProfileRepo = async (_id, data) => {
  return await UserModel.findOneAndUpdate(_id, data, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });
};

export const getAllUsersRepo = async () => {
  return UserModel.find({});
};

export const deleteUserRepo = async (_id) => {
  return await UserModel.findByIdAndDelete(_id);
};

export const updateUserRoleAndProfileRepo = async (_id, data) => {
  // Write your code here for updating the roles of other users by admin
  const allowedFields=["profile","role"];
  const updateData={};

  for(const key of allowedFields){
    if(data[key]!==undefined){
      data[key]=updateData[key];
    }
  }

  //Validate Role

  if(updateData.role && !["admin","users"].includes(updateData.role.toLowerCase())){
    throw new Error("Invalid role value");
  }

  const user=await UserModel.findByIdAndUpdate(_id,data,{
    new:true,
    runValidators:true
  });

  if(!user){
    throw new Error("User not found");
  }

  return user;

};
