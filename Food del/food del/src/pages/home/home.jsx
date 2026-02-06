import { useState } from 'react';
import ExploreMenu from '../../components/exploremenu/explore';
import Header from '../../components/navbar/header/header';
import './home.css'
import FoodDisplay from '../../components/food-display/food display';
import AppDownlaod from '../../components/appdownload/appload'

const Home = () => {

    const [category,setCategory] = useState("All");
    return(
        <>
          <Header/>
          <ExploreMenu category={category} setCategory={setCategory}/>
          <FoodDisplay category={category}/>
          <AppDownlaod/>
        </>
    );
};

export default Home