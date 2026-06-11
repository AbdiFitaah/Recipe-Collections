import React, { useState } from 'react'

const ReceipeCollection = () => {

    const category=['All','Breakfast','Lunch','Dinner']

    const recipe=[
        
        {
            id: 1,
            title:'pancake',
            category:'Breakfast',
            time:'20 min',
            dificulty:'easy',
            image:'🥮',
            ingredients:['flour','eggs','milk','butter']
        },
        {
            id: 2,
            title:'salad',
            category:'Breakfast',
            time:'20 min',
            dificulty:'easy',
            image:'🥮',
            ingredients:['flour','eggs','milk','butter']
        },
        {
            id: 3,
            title:'pasta carbonara',
            category:'Lunch',
            time:'20 min',
            dificulty:'medium',
            image:'🥮',
            ingredients:['flour','eggs','milk','butter']
        },
        {
            id: 4,
            title:'cake',
            category:'Lunch',
            time:'20 min',
            dificulty:'medium',
            image:'🥮',
            ingredients:['flour','eggs','milk','butter']
        }
    ];

    const [selectedCategory,setSelectedCategory] = useState("All");

    const recipeFileter = selectedCategory == "All" ? recipe :recipe.filter((re) => re.category == selectedCategory);


  return (
    <div className='bg-amber-100 min-h-screen'>
        <div className="w-4/5 m-auto text-center">
            <div className=''>
                <h1 className='text-center font-semibold text-4xl text-black'>My Recipe  Collection</h1>
                <p className='text-center text-gray-500'>Find Your Receipe and start Your Cooking</p>
            </div>

           <div className="mt-10 flex gap-5 justify-center items-center">
                {
                    category.map((category)=>(
                        <button onClick={()=> setSelectedCategory(category)} className={`${ selectedCategory == category ?"bg-orange-500 text-white " : "bg-gray-200 text-black"} px-2.5 py-0.5 rounded-xl`}>{category}</button>
                    ))
                }

           </div> 

           <div className="mt-11 grid grid-cols-2 gap-16 m-auto w-4/5">
                {
                  recipeFileter.map((recepe) =>(
                    <div key = {recepe.id} className="p-7 bg-white rounded-2xl shadow-2xl">
                    <div className='flex mb-2.5 justify-between'>
                        <h2 className='capitalize font-bold text-1xl'>{recepe.title}</h2>
                        <span>{recepe.image}</span>
                    </div>
                    <div className='flex gap-2'>
                        <span className='text-gray-500'>{recepe.time}</span>
                        <span className={`${ recepe.dificulty == "easy"?"bg-green-300 text-green-600":"bg-orange-300 text-orange-500"} px-1`}>{recepe.dificulty}</span>
                    </div>
                    <div className='flex flex-col mt-3'>
                        <h3 className='text-left text-xl text-gray-600'>Ingreidents</h3>
                        <div className='flex gap-3 mt-4 mb-2'>
                            {recepe.ingredients.map(map=>(
                                <a className='bg-gray-200 px-1' href="">{map}</a>
                            ))}
                        </div>
                    </div>
                    
                           
                </div>
                ))
              }   
           </div>
           <h1>{ recipeFileter.length == 0 && "There is No Menu" }</h1>

        </div>
    </div>
  )
}

export default ReceipeCollection