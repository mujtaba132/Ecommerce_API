import { Types } from "mongoose"
import { type GeneralResType, type GetDataResType } from "../../types/product_query.types.js"
import type { CategoryType } from "./categories.model.js"
import categoryModel from "./categories.model.js"
import AppError from "../../utils/error.utils.js"

export async function getCategoryWithQuery(page:number,limit:number,filter:Record<string,any>,sort:Record<string,any>) {

    const totalResults = await categoryModel.countDocuments(filter)
    const totalPages = Math.ceil(totalResults / limit) ?? 0

    const result = await categoryModel
        .find(filter)
        .select('-__v ')
        .sort(sort)
        .skip((page-1)*limit)
        .limit(limit)

    const response: GetDataResType<CategoryType> = {
        page: page,
        page_count: result.length,
        data: result,
        total_results: totalResults,
        total_pages: totalPages
    }

    return response
}


export async function getCategoryWithId(id:string){
          
    const response = await categoryModel
    .aggregate([
         {$match: {_id : new Types.ObjectId(id)}},
         {
             $lookup:{
                  from:"products",
                  localField:"_id",
                  foreignField:"categoryId",
                  as:"products"
             } 
         },
         {
            $addFields:{
                productCount:{
                    $size : '$products'
                },
            }
         },
         {
             $project:{
                products : 0
             }
         }
    ])

     if(response.length==0){
           throw new AppError(400,'No Category found with given id')
        }

    return response[0]

}


export async function getCategoryDetail(id:string){
        const response = await categoryModel.aggregate([
            {
                $match: {
                _id: new Types.ObjectId(id)
               }
            },
            {
                $lookup:{
                     from: "products",
                     let: {catId : '$_id'},
                     pipeline:[
                        {
                            $match:{
                                 $expr:{
                                      $eq:["$categoryId",'$$catId']
                                 }
                            },
                        },
                        {
                            $project: {
                                category : 0
                            }
                        },
                        {
                            $lookup:{
                                from:'Brands',
                                localField:'brand',
                                foreignField:'_id',
                                as:'brand'
                            },
                        },
                        {
                             $unwind:{
                              path : "$brand",
                              preserveNullAndEmptyArrays: true

                            },
                        },
                     ],
                     as: 'products'
                },
            },
            {
                $project:{
                    products: '$products',
                     maxPrice:{
                        $max : "$products.price"
                     },
                     minPrice:{
                        $min : "$products.price"
                     },
                     avgPrice:{
                        $avg : "$products.price"
                     }
                }
            }
        ])
        
         if(response.length==0){
           throw new AppError(400,'No Category found with given id')
        }

    return response[0]
}


export async function createCategory(category:CategoryType):Promise<GeneralResType>{
       
      const result  = await categoryModel.create(category)
      
      const response:GeneralResType = {
          success:true,
          message:'New Category has been added.',
          id:result.id
      }

      return response
}

export async function updateCategoryById(id:string,category:CategoryType):Promise<GeneralResType>{
       
      await categoryModel.findByIdAndUpdate(id,category)
      
      const response:GeneralResType = {
          success:true,
          message:'Category has been updated.',
          id:id
      }

      return response
      
}


export async function deleteCategoryById(id:String):Promise<GeneralResType>{
       
      await categoryModel.findByIdAndDelete(id)
      
      const response:GeneralResType = {
          success:true,
          message:'Category has been deleted.',
          id: id.toString()
      }

      return response
      
}