import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "User already exists" });
  const user = await User.create({ name, email, password, role });
  res.status(201).json({
    message:"Registration successfully",
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({success:false, message: "Invalid credentials" });
  const isMatch = await user.comparePassword(password);
  if (!isMatch) return res.status(401).json({ success:false, message: "Invalid credentials" });
  res.status(200).json({
    success:true,
    message:"Login successful",
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  });
};



export const GetUserDetails = async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 })  
      .populate('role'); 

    res.status(200).json({
      success: true,
      message: 'Get user details',
      users,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


export const deleteUserDetail= async(req, res)=>{
  try{
    const userId =req.params.id;
    console.log("frontend id",userId);
    if(!userId){
        return res.status(400).json({
          success:false,
          message:"Please provide a valid ID"
        });
    }
    const userDetails = await User.findByIdAndDelete(userId);
     if(!userDetails){
       return res.status(404).json({
         success:false,
         message:"No such user found"
       })
     }
     return res.status(200).json({
      success:true,
      message:'User deleted succcessfully'
     })
  }catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const GetUser=async(req,res)=>{
  try{
    const userId=req.params.id;
    
    if(!userId){
      return res.status(400).json({
        success:false,
        message:"Please provide a valid Id"
      })
    }
    const Userdetails =await User.findById({_id:userId},{ password: 0 });
    if(!Userdetails){
      return res.status(404).json({
        success:false,
        message:"No such user found"
      })
    }
    return res.status(200).json({
      success:true,
      message:"User Details",
      Userdetails
    }); 

  }catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}
export const UpdateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, role } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid ID"
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, role },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      updatedUser
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
