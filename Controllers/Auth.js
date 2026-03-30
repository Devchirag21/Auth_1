
const bcrypt = require("bcrypt");
const User = require("../model/User");


//signup 
exports.signup = async (req,res) => {
    try{
        //get data
        const {name,email,password,role} = req.body;
        //check for user
        const existingUser = await User.findOne({email});
        console.log("Existing User:", existingUser);
        if(existingUser){
            return res.status(400).json({
                success:false,
                Message:"User already exists"
            })
        }

        //secure password
        let hashedPassword;
        try{
            hashedPassword = await bcrypt.hash(password, 10);
        }
        catch(err){
            return res.status(500).json({
                success:false,
                Message:"error in hashing password"
            });
             
        }
        //create user

        const user =  await User.create({
            name,email,password:hashedPassword,role
        })

        return res.status(200).json({
            success:true,
            Message:"User created successfully",
        });

    } catch(error) {  
        console.error("Error in signup controller", error);
        return res.status(500).json({
            success:false,
            Message:"Error while signing up"
        })
    }
}