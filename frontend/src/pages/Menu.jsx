import React from 'react'
import MenuHero from '../components/Menucomponents/MenuHero'
import CategoryFilter from '../components/Menucomponents/CategoryFilter'
import FoodFilter from '../components/Menucomponents/FoodFilter'
import FoodGrid from '../components/Menucomponents/FoodGrid'
import { useParams } from 'react-router-dom'

const Menu = () => {

  const {category} = useParams()

  return (
    <div>
        <MenuHero />
        <CategoryFilter />
        <FoodFilter />
        <FoodGrid category ={category}/>
    </div>
  )
}

export default Menu