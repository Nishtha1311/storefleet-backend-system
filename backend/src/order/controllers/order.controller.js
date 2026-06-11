// Please don't change the pre-written code
// Import the necessary modules here

import { createNewOrderRepo } from "../model/order.repository.js";
import { ErrorHandler } from "../../../utils/errorHandler.js";
import OrderModel from "../model/order.schema.js";

export const createNewOrder = async (req, res, next) => {
  // Write your code here for placing a new order
  try{

    const userId=req.user;

    const{
      shippingInfo,
      orderedItems,
      paymentInfo,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    }=req.body;


    if(!shippingInfo || !orderedItems || paymentInfo){
      return next(new ErrorHandler(400,"Missing Order details"));
    }

    
    const data={
      shippingInfo,
      orderedItems,
      paymentInfo,
      user:userId,
      paidAt:new Date(),
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    };
    const newOrder=await createNewOrderRepo(data);
    
    res.status(201).json({
      success:true,
      message:"Order placed successfully",
      order:newOrder
    });

  }catch(error){
    return next(new ErrorHandler(500,error.message));
  }
};
