import mongoose from 'mongoose'

const internSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full Name is required'],
      trim: true,
    },
    fatherName: {
      type: String,
      required: [true, 'Father Name is required'],
      trim: true,
    },
    aadharNumber: {
      type: String,
      required: [true, 'Aadhar Number is required'],
      trim: true,
    },
    aadharFile: {
      type: String,
      default: '',
    },
    panNumber: {
      type: String,
      required: [true, 'PAN Number is required'],
      trim: true,
    },
    panFile: {
      type: String,
      default: '',
    },
    bankAccount: {
      type: String,
      trim: true,
      default: '',
    },
    accountHolder: {
      type: String,
      trim: true,
      default: '',
    },
    ifsc: {
      type: String,
      trim: true,
      default: '',
    },
    contactNumber: {
      type: String,
      trim: true,
      default: '',
    },
    currentAddress: {
      type: String,
      trim: true,
      default: '',
    },
    permanentAddress: {
      type: String,
      trim: true,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
)

const Intern = mongoose.model('Intern', internSchema)
export default Intern
