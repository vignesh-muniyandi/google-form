const formFields = [
  { type: 'text', name: 'fullName', label: 'Full Name as mentioned PAN / Aadhar card' },
  { type: 'text', name: 'fatherName', label: 'Father Name as ID proof(Aadhar/PAN)' },
  { type: 'text', name: 'aadharNumber', label: "Your's Aadhar card Number" },
  { type: 'file', name: 'aadharFile', label: 'Your Aadhar card' },
  { type: 'text', name: 'panNumber', label: "Your's PAN Card Number" },
  { type: 'file', name: 'panFile', label: "Your's PAN Card" },
  { type: 'text', name: 'bankAccount', label: "Your's Bank Account Number" },
  { type: 'text', name: 'accountHolder', label: 'Account Holder Name' },
  { type: 'text', name: 'ifsc', label: 'IFSC code and Branch Name' },
  { type: 'text', name: 'contactNumber', label: "Your's Primary Contact Number" },
  { type: 'text', name: 'currentAddress', label: 'Current Address (House NO, Street, Location, District, PIN code)' },
  { type: 'text', name: 'permanentAddress', label: 'Permanent Address (House NO, Street, Location, District, PIN code)' },
  { type: 'text', name: 'email', label: "Your Email ID" },
]

export default formFields
