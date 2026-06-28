import axios from 'axios'
import Intern from '../models/Intern.js'

// Create a new intern record
export const createIntern = async (req, res) => {
  try {
    const {
      fullName,
      fatherName,
      aadharNumber,
      panNumber,
      bankAccount,
      accountHolder,
      ifsc,
      contactNumber,
      currentAddress,
      permanentAddress,
      email,
      googleAccessToken,
    } = req.body

    const normalizedEmail = Array.isArray(email) ? email[0] : email
    const normalizedGoogleAccessToken = Array.isArray(googleAccessToken) ? googleAccessToken[0] : googleAccessToken

    if (!fullName || !fatherName || !aadharNumber || !panNumber) {
      return res.status(400).json({
        success: false,
        message: 'fullName, fatherName, aadharNumber, and panNumber are required',
      })
    }

    let verifiedEmail = normalizedEmail || ''
    if (normalizedGoogleAccessToken) {
      const tokenResponse = await axios.get(`https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=${normalizedGoogleAccessToken}`)
      const { email: tokenEmail, email_verified } = tokenResponse.data

      if (!email_verified) {
        return res.status(401).json({
          success: false,
          message: 'Google account email is not verified',
        })
      }

      if (normalizedEmail && normalizedEmail !== tokenEmail) {
        return res.status(400).json({
          success: false,
          message: 'Google account email does not match submitted email',
        })
      }

      verifiedEmail = tokenEmail
    }

    const aadharFile = req.files?.aadharFile?.[0]?.filename || ''
    const panFile = req.files?.panFile?.[0]?.filename || ''

    const internData = {
      fullName,
      fatherName,
      aadharNumber,
      aadharFile,
      panNumber,
      panFile,
      bankAccount: bankAccount || '',
      accountHolder: accountHolder || '',
      ifsc: ifsc || '',
      contactNumber: contactNumber || '',
      currentAddress: currentAddress || '',
      permanentAddress: permanentAddress || '',
      email: verifiedEmail || '',
    }

    const savedIntern = await Intern.create(internData)

    res.status(201).json({
      success: true,
      message: 'Intern data saved successfully',
      data: savedIntern,
    })
  } catch (error) {
    console.error('Error creating intern:', error)

    const validationMessage = error?.errors && Object.values(error.errors).length > 0
      ? Object.values(error.errors).map((item) => item.message || item).join(', ')
      : error?.message || 'Failed to save intern data'

    res.status(500).json({
      success: false,
      message: validationMessage,
    })
  }
}

// Get all intern records, newest first
export const getAllInterns = async (req, res) => {
  try {
    const interns = await Intern.find().sort({ createdAt: -1 })
    res.status(200).json({
      success: true,
      data: interns,
    })
  } catch (error) {
    console.error('Error fetching interns:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch interns',
    })
  }
}

// Get a single intern by ID
export const getInternById = async (req, res) => {
  try {
    const intern = await Intern.findById(req.params.id)
    if (!intern) {
      return res.status(404).json({
        success: false,
        message: 'Intern not found',
      })
    }

    res.status(200).json({
      success: true,
      data: intern,
    })
  } catch (error) {
    console.error('Error fetching intern:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch the intern',
    })
  }
}

// Delete an intern by ID
export const deleteIntern = async (req, res) => {
  try {
    const intern = await Intern.findById(req.params.id)
    if (!intern) {
      return res.status(404).json({
        success: false,
        message: 'Intern not found',
      })
    }

    await intern.deleteOne()

    res.status(200).json({
      success: true,
      message: 'Intern deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting intern:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete the intern',
    })
  }
}
