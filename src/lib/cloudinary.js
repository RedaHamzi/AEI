const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dft9epk7d'
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'aei_preset'

/**
 * Upload a single file to Cloudinary using unsigned preset
 * @param {File} file - The file to upload
 * @param {Object} options - Optional folder and tags
 * @returns {Promise<string>} - Secure URL of uploaded file
 */
export async function uploadToCloudinary(file, options = {}) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', UPLOAD_PRESET)
  
  if (options.folder) {
    formData.append('folder', options.folder)
  }
  if (options.tags) {
    formData.append('tags', options.tags.join(','))
  }

  const resourceType = file.type.startsWith('video/') ? 'video' : 
                       file.type.startsWith('image/') ? 'image' : 'raw'

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error?.message || 'Upload failed')
  }

  const data = await response.json()
  return data.secure_url
}

/**
 * Upload multiple files to Cloudinary
 * @param {File[]} files - Array of files to upload
 * @param {Function} onProgress - Optional progress callback (index, total)
 * @returns {Promise<string[]>} - Array of secure URLs
 */
export async function uploadMultipleToCloudinary(files, onProgress) {
  const urls = []
  for (let i = 0; i < files.length; i++) {
    const url = await uploadToCloudinary(files[i])
    urls.push(url)
    if (onProgress) onProgress(i + 1, files.length)
  }
  return urls
}

/**
 * Get optimized Cloudinary URL with transformations
 * @param {string} url - Original Cloudinary URL
 * @param {Object} options - Transformation options
 */
export function getOptimizedUrl(url, options = {}) {
  if (!url || !url.includes('cloudinary.com')) return url
  
  const { width, height, quality = 'auto', format = 'auto' } = options
  const transformations = ['f_' + format, 'q_' + quality]
  
  if (width) transformations.push('w_' + width)
  if (height) transformations.push('h_' + height)
  
  const transform = transformations.join(',')
  return url.replace('/upload/', `/upload/${transform}/`)
}
