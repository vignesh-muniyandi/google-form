import React, { useEffect, useRef, useState } from 'react'
import { FileImage, FileText, Upload, X } from 'lucide-react'

const FileUploadField = ({ label, required, file, fileName, fileType, onFileChange, onRemoveFile, name, error }) => {
  const inputRef = useRef(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const isImage = fileType?.startsWith('image/')
  const isPdf = fileType === 'application/pdf'

  useEffect(() => {
    if (file && isImage) {
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(objectUrl)
      return () => URL.revokeObjectURL(objectUrl)
    }
    setPreviewUrl('')
  }, [file, isImage])

  const handleRemove = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
    }
    onRemoveFile(name)
  }

  return (
    <div className={`mt-3 rounded-[8px] border bg-white p-5 shadow-form ${error ? 'border-red-500' : 'border-[#dadce0]'}`}>
      <label className="mb-4 block text-[16px] font-medium text-[#202124]">
        <span>{label}</span>
        {required && <span className="text-[#d93025]"> *</span>}
      </label>
      <p className="mb-4 file-hint">Upload 1 supported file: PDF or image. Max 100 MB.</p>

      {!fileName ? (
        <label className={`file-add-btn cursor-pointer transition-shadow duration-200 hover:shadow-sm ${error ? 'border-red-300 bg-red-50' : ''}`}>
          <Upload className={`h-4 w-4 ${error ? 'text-red-500' : 'text-[#202124]'}`} />
          <span className="text-[14px] text-[#202124]">Add file</span>
          <input ref={inputRef} type="file" name={name} accept="image/*,.pdf" onChange={onFileChange} className="hidden" />
        </label>
      ) : (
        <div className="rounded-[6px] border border-[#dadce0] bg-[#f8f9fa] p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              {isImage ? (
                <FileImage className="h-5 w-5 shrink-0 text-[#1a73e8]" />
              ) : isPdf ? (
                <FileText className="h-5 w-5 shrink-0 text-[#d93025]" />
              ) : (
                <Upload className="h-5 w-5 shrink-0 text-[#5f6368]" />
              )}
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium text-[#202124]">{fileName}</p>
                <p className="text-[12px] file-hint">Uploaded successfully</p>
              </div>
            </div>
            <button type="button" onClick={handleRemove} className="rounded-full p-1 text-[#5f6368] transition hover:bg-[#e8eaed] hover:text-[#202124]" aria-label={`Remove ${label}`}>
              <X className="h-4 w-4" />
            </button>
          </div>
          {previewUrl && (
            <div className="mt-3 overflow-hidden rounded-[6px] border border-[#dadce0] bg-white">
              <img src={previewUrl} alt={fileName} className="h-[160px] w-full object-contain" />
            </div>
          )}
        </div>
      )}

      {error && !fileName && <p className="mt-2 text-sm text-red-600">This file is required</p>}
    </div>
  )
}

export default FileUploadField
