import ordermodel   from "../models/ordermodel.js";
import usermodel from  "../models/usermodel.js";
import Stripe from "stripe"


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const placeorder = async(req,res)=>{
    const frontend_url = "http://localhost:5173"
    try {
        const neworder = new ordermodel({
            userid:req.body.userid,
            items:req.body.items,
            amount:req.body.amount,
            address:req.body.address

        })
        await neworder.save();
        await usermodel.findByIdAndUpdate(req.body.userid,{cartdata:{}})
        const line_items = req.body.items.map(()=>({
            pricedata:{
                currency:"usd",
                product_data:{
                    name:item.name
                },
                unit_amount:item.price *100
            },
            quantity: item.quantity
        }))
        line_items.push({
            price_data:{
                currency:"dollar",
                product_data:{
                    name:"Delivery charges"
                },
                unit_amount:2
            },
            quantity:1
        })
        const session = await stripe.checkout.sessions.create({
            line_items:line_items,
            mode:"payment",
            success_url:`${frontend_url}/verify?success=true&orderid=${neworder._id}`,
            cancel_url:`${frontend_url}/verify?success=false&orderid=${neworder._id}`,

        })
        res.json({success:true,session_url:session.url})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}
export {placeorder}