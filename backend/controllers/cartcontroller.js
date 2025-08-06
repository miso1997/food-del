import usermodel from "../models/usermodel.js"

//add items to user cart

const addtocart = async (req,res)=>{
    try {
        let userdata = await usermodel.findById(req.body.userid)
        let cartdata = await userdata.cartdata;
        if (!cartdata[req.body.itemid]){
            cartdata[req.body.itemid]=1
        }else{
              cartdata[req.body.itemid]+=1
        }
        await usermodel.findByidAndUpdate(req.body.userid,{cartdata})
        res.json({success:true,message:"Add to cart!!"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

//remove items from user carts
const removefromcart= async(req,res)=>{
    try {
        let userdata= await usermodel.findById(req.body.userid);
        let cartdata = await userdata.cartdata;
        if (cartdata[req.body.itemid]>0){
            cartdata[req.body.itemid] -=1;
        }
        await usermodel.findByIdAndUpdate(req.body.userid,{cartdata});
        res.json({success:true,message:"Removed from cart"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

//fetch user cart data
const getcart = async(req,res)=>{
    try {
        let userdata = await usermodel.findById(req.body.userid);
        let cartdata = await userdata.cartdata;
        res.json({success:true,cartdata})
    } catch (error) {
        console.log(error)
        res.json({success:false, message:"Error"})
    }
}

export {addtocart,removefromcart,getcart}