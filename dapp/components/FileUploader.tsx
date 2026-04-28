'use client'

import { useState, useCallback, useRef } from 'react'
import { Upload, File, Hash, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { HashUtils } from '../utils/hash'

interface FileUploaderProps {
  onFileHash?: (hash: string) => void
}

export function FileUploader({ onFileHash }: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null)
  const [hash, setHash] = useState<string>('')
  const [isCalculating, setIsCalculating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Track drag state for enhanced visual feedback during drag & drop operations
  const [isDragging, setIsDragging] = useState(false)

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setError(null)
    setIsCalculating(true)

    try {
      const fileHash = await HashUtils.calculateFileHash(selectedFile)
      setHash(fileHash)
      onFileHash?.(fileHash)
    } catch (error: any) {
      setError(error.message || 'Failed to calculate file hash')
    } finally {
      setIsCalculating(false)
    }
  }, [onFileHash])

  // Track if we're actually leaving the drop zone, not just entering a child element
  const dragEnterCounter = useRef(0)

  // Handle drag enter event - provides visual feedback when file enters drop zone
  const handleDragEnter = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    dragEnterCounter.current++
    if (dragEnterCounter.current === 1) {
      setIsDragging(true)
    }
  }, [])

  // Handle drag leave event - removes visual feedback when file leaves drop zone
  const handleDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    dragEnterCounter.current--
    if (dragEnterCounter.current === 0) {
      setIsDragging(false)
    }
  }, [])

  // Handle drag over event - required to allow drop operation
  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }, [])

  // Handle drop event - processes dropped file and resets drag state
  const handleDrop = useCallback(async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    dragEnterCounter.current = 0
    setIsDragging(false)
    
    const files = event.dataTransfer.files
    if (files.length === 0) return

    const droppedFile = files[0]
    setFile(droppedFile)
    setError(null)
    setIsCalculating(true)

    try {
      const fileHash = await HashUtils.calculateFileHash(droppedFile)
      setHash(fileHash)
      onFileHash?.(fileHash)
    } catch (error: any) {
      setError(error.message || 'Failed to calculate file hash')
    } finally {
      setIsCalculating(false)
    }
  }, [onFileHash])

  return (
    <div className="space-y-4">
      {/* File Upload Area */}
      <div className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
        isDragging 
          ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20 animate-pulse-border' 
          : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 bg-gray-50 dark:bg-gray-700/50 hover:scale-[1.02]'
      }`}>
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          className="space-y-3"
        >
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
            <Upload className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          
          <div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
              Upload a Document
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              Drag and drop a file here, or click to select
            </p>
            
            <input
              id="file-input"
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept="*/*"
            />
            
            <label
              htmlFor="file-input"
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer transition-colors text-sm font-medium"
            >
              <File className="w-4 h-4" />
              <span>Choose File</span>
            </label>
          </div>
        </div>
      </div>

      {/* File Info */}
      {file && (
        <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600 animate-slide-up">
          <div className="flex items-center space-x-2 mb-2">
            <File className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-gray-900 dark:text-white text-sm">
              {file.name}
            </span>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-300">
            Size: {(file.size / 1024).toFixed(2)} KB
          </div>
        </div>
      )}

      {/* Hash Display */}
      {isCalculating && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 border border-yellow-200 dark:border-yellow-800">
          <div className="flex items-center space-x-2">
            <Loader2 className="w-4 h-4 animate-spin text-yellow-600 dark:text-yellow-400" />
            <span className="text-yellow-800 dark:text-yellow-200 font-medium text-sm">
              Calculating file hash...
            </span>
          </div>
        </div>
      )}

      {hash && !isCalculating && (
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800 animate-scale-in">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="font-medium text-green-800 dark:text-green-200 text-sm">
              File Hash Generated Successfully
            </span>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded p-2 border border-green-200 dark:border-green-700">
            <div className="flex items-center space-x-1.5 mb-1.5">
              <Hash className="w-3 h-3 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-green-800 dark:text-green-200">SHA-256 Hash:</span>
            </div>
            <code className="text-xs font-mono text-gray-900 dark:text-white break-all">
              {hash}
            </code>
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3 border border-red-200 dark:border-red-800 animate-shake">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-red-800 dark:text-red-200 font-medium text-sm">
              {error}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}