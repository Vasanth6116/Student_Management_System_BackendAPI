import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
const userSchema = new Schema(
   {
      email: {
         type: String,
         required: true,
         unique: true,
         lowercase: true,
         trim: true,
      },

      password: {
         type: String,
         required: true,
         select: false,
      },
      isActive: {
         type: Boolean,
         default: true,
      },
      refreshToken: {
         type: String,
      },
   },

   { timestamps: true },
);
//hashing the password before saving
userSchema.pre("save", async function () {
   if (!this.isModified("password")) return;

   this.password = await bcrypt.hash(this.password, 10);
});
//removing the password when display
userSchema.methods.toJSON = function () {
   const obj = this.toObject();
   delete obj.password;
   return obj;
};
userSchema.methods.comparePassword = async function (password) {
   return await bcrypt.compare(password, this.password);
};
export default mongoose.model("User", userSchema);
