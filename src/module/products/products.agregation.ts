export const product_pipeline = (
  filter: Record<string, any>, 
  sort: Record<string, any> = {}
)=> {
     let pipeline: any[] = [
                {
                    $match: filter
                },
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'categoryId',
                        foreignField: '_id',
                        as: 'category',
                        pipeline: [
                            {
                                $lookup: {
                                    from: 'categories',
                                    localField: 'parent',
                                    foreignField: '_id',
                                    as: 'parent'
                                }
                            },
                            {
                                $unwind:{
                                    path: '$parent',
                                    preserveNullAndEmptyArrays: true
                                }
                            },
                            {
                                $project: {
                                    'parent.__v': 0,
                                    'parent._id': 0
                                }
                            }
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'brands',
                        localField: 'brandId',
                        foreignField: '_id',
                        as: 'brand'
                    }
                },
                {
                    $unwind: {
                        path: '$brand',
                        preserveNullAndEmptyArrays: true
                    }
                },
                {
                    $unwind: '$category'
                },
                {
                    $project: {
                        __v: 0,
                        categoryId: 0,
                        'category.__v': 0,
                        'category._id': 0,
                        'brand.__v': 0,
                        'brand._id': 0,
                        'parent.__v': 0,
                        'parent._id': 0,
                    }
                },
    
                ... Object.keys(sort).length > 0 ? [{$sort:sort}] : []
            ]
    
    return pipeline
}