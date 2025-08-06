import mongoose from 'mongoose'

export const connectdb = async () =>{
    await mongoose.connect('mongodb+srv://sinhaamuskann:01091997@cluster0.fbtbv8e.mongodb.net/food-del')
    .then(()=> console.log("DB connected"))
}