import type { BrandType } from "./brands.model.js";
import brandModel from "./brands.model.js";


export async function getBrandsWithQuery(page:number=1,limit:number=6) {

    const totalResults = await brandModel.countDocuments()
    const totalPages = Math.ceil(totalResults / limit)

    const result = await brandModel
        .find()
        .skip((page-1)*limit)
        .limit(limit)

    return {
        page: page,
        page_count: result.length,
        data: result,
        total_pages: totalPages,
        total_results: totalResults
    }

}

export async function createBrand(newBrand: BrandType){

    const result = await brandModel.create(newBrand)
    return {
        success: true,
        message: "New Brand has been added.",
        id: result._id.toString()
    }
}

export async function getBrandWithId(id: string) {

    const result = await brandModel.findById(id)
    return result

}

export async function updateBrandWithId(id: string, newBrand: BrandType){

    const result = await brandModel.findByIdAndUpdate(id, newBrand)
    return {
        success: true,
        message: "Brand has been updated successfully.",
        id: id
    }
}

export async function deleteBrandWithId(id: string){

    await brandModel.findByIdAndDelete(id)
    return {
        success: true,
        message: "Brand has been deleted.",
        id: id
    }

}
