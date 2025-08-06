import { createContext, useEffect, useState } from "react";
import axios from "axios"
export const Storecontext = createContext(null)

const StorecontextProvider = (props) => {

    const [cartItems, setcartItems] = useState({})
    const url = "http://localhost:4000"
    const [token, settoken] = useState("")
    const [food_list, setfoodlist] = useState([])

    const addtocart = async(itemid) => {
        if (!cartItems[itemid]) {
            setcartItems((prev) => ({ ...prev, [itemid]: 1 }))
        }
        else {
            setcartItems((prev) => ({ ...prev, [itemid]: prev[itemid] + 1 }))
        }
        if(token){
            await axios.post(url+"/api/cart/add",{itemid},{headers:{token}})
        }
    }

    const removefromcart = async(itemid) => {
        setcartItems((prev) => {
            if (!prev[itemid]) return prev;

            const updated = { ...prev, [itemid]: prev[itemid] - 1 };
            if (updated[itemid] <= 0) {
                delete updated[itemid];
            }
            return updated;
        });

        if (token){
            await axios.post(url+"/api/cart/remove",{itemid},{headers:{token}})
        }
    };


    const getTotalAmount = () => {
        let total = 0;

        for (const itemId in cartItems) {
            const item = food_list.find((food) => food._id === itemId);
            if (item) {
                total += item.price * cartItems[itemId];
            }
        }

        return total;
    };

    const fetchfoodlist = async () => {
        const response = await axios.get(url + "/api/food/list")
        setfoodlist(response.data.data)
    }


    const loadcartdata = async(token)=>{
        const response = await axios.post(url+"/api/cart/get",{},{headers:{token}})
        setcartItems(response.data.cartdata)
    }
    useEffect(() => {
        async function loaddata() {
            await fetchfoodlist()
            if (localStorage.getItem("token")) {
                settoken(localStorage.getItem("token"))
                await loadcartdata(localStorage.getItem("token"))
            }
        }
        loaddata()
    }, [])


    useEffect(() => {
        console.log(cartItems)
    }, [cartItems])
    const contextvalue = {
        food_list,
        cartItems,
        setcartItems,
        addtocart,
        removefromcart,
        getTotalAmount,
        url,
        token,
        settoken
    }
    return (
        <Storecontext.Provider value={contextvalue}>
            {props.children}
        </Storecontext.Provider>
    )
}
export default StorecontextProvider;