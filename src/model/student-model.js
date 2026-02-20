import e from "express";
import mongoose, { Schema } from "mongoose";
const studentSchema = new Schema({
   user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
   },
   studentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
   },
   Name: {
      type: String,

      trim: true,
   },
   bio: {
      type: String,
      maxlength: 500,
   },
   gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
   },
   dateOfBirth: Date,
   bloodGroup: String,
   contact: {
      collegeEmail: {
         type: String,
      },
      personalEmail: String,
      phone: String,
      emergencyContact: {
         name: String,
         relation: String,
         phone: String,
      },
      address: {
         street: String,
         city: String,
         state: String,
         pincode: String,
         country: String,
      },
   },
   academic: {
      course: {
         type: String,
      },
      department: String,
      year: Number,
      semester: Number,
      section: String,
      rollNumber: String,
      cgpa: {
         type: Number,
         min: 0,
         max: 10,
      },
      attendancePercentage: {
         type: Number,
         min: 0,
         max: 100,
      },
   },
   profile: {
      skills: [String],
      certifications: [
         {
            title: String,
            issuer: String,
            year: Number,
            credentials: String,
         },
      ],
      projects: [
         {
            title: String,
            description: String,
            techStack: [String],
            link: String,
            githubLink: String,
         },
      ],
      internships: [
         {
            company: String,
            role: String,
            startDate: Date,
            endDate: Date,
            description: String,
         },
      ],
   },
});
//indexing for faster queries
studentSchema.index({ "academic.department": 1 }); //indexing department for faster search
studentSchema.index({ "academic.cgpa": -1 }); //indexing cgpa for sorting in descending order
studentSchema.index({ "profile.skills": 1 }); //indexing skills for faster search
export default mongoose.model("Student", studentSchema);
