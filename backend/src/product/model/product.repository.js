import ProductModel from "./product.schema.js";

export const addNewProductRepo = async (product) => {
  return await new ProductModel(product).save();
};

export const getAllProductsRepo = async () => {
  return await ProductModel.find({});
};

export const updateProductRepo = async (_id, updatedData) => {
  return await ProductModel.findByIdAndUpdate(_id, updatedData, {
    new: true,
    runValidators: true,
    useFindAndModify: true,
  });
};

export const deleProductRepo = async (_id) => {
  return await ProductModel.findByIdAndDelete(_id);
};

export const getProductDetailsRepo = async (_id) => {
  return await ProductModel.findById(_id);
};

export const getTotalCountsOfProduct = async () => {
  return await ProductModel.countDocuments();
};

export const findProductRepo = async (productId) => {
  return await ProductModel.findById(productId);
};

export const searchProductRepo=async(keyword)=>{
  const query=keyword?{name:{$regex:keyword, $options:"i"}}:{}  //Case insensitive search

  return ProductModel.find(query);

};

export const filterProductRepo=async(category,minPrice,maxPrice)=>{
  const filter={};

  //Filter by category if provided
  if(category){
    filter.category=category;
  }

  if(minPrice!==undefined && maxPrice!==undefined){
    filter.price={$gte:minPrice, $lte:maxPrice};
  }
  else if(minPrice!==undefined){
    filter.price={$gte:minPrice}
  }
  else if(maxPrice!==undefined){
    filter.price={$lte:maxPrice}
  }

  return ProductModel.find(filter);

  
};
