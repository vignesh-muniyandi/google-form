import React from 'react'

const InputField = ({ label, required, value, onChange, name, error }) => {
  return (
    <div className={`bg-white border rounded-[8px] p-5 mt-3 ${
      error ? 'border-red-500 shadow-none' : 'border-[#dadce0] shadow-form'
    }`}>
      <label className="block text-[16px] text-[#202124] mb-4 font-medium">
        <span>{label}</span>
        {required && <span className="text-[#d93025]"> *</span>}
      </label>
      <div className={`form-input-box border ${error ? 'border-red-300 bg-red-50' : 'border-[#dadce0] bg-white'}`}>
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          placeholder="Your answer"
          className="w-full bg-transparent border-0 outline-none text-[15px] leading-6 text-[#202124] placeholder:text-[#9aa0a6] focus:outline-none"
          style={{ paddingTop: 6 }}
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-600">This field is required</p>}
    </div>
  )
}

export default InputField
