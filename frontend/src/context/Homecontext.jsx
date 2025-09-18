import React,{createContext} from 'react'
import { products } from '../allproduct';
export const Homecontext=createContext(null);
function Homecontextprovider(props) {
    const contextvalue={products};
  return (
   <Homecontext.Provider value={contextvalue}>
    {props.children}

   </Homecontext.Provider>
  )
}

export default Homecontextprovider