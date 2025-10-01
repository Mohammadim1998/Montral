import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import UploadRouteHandler from '../../../../../serverHelpers/Funcs/Uploads/UploadRouteHandler'
import path from 'path'

export async function POST (req) {
  try {
    const formData = await req.formData()
    const files = formData.getAll('Files')

    const urls = await Promise.all(files.map(saveFile))

    return NextResponse.json(urls)
  } catch (error) {
    console.error('Error processing the form data:', error)
    return NextResponse.json(false)
  }
}

const saveFile = async file => {
  try {
    const buffer = await file.arrayBuffer()
    const UploadRoute = await UploadRouteHandler(file.name)

    const directoryPath = path.dirname(UploadRoute)
    await fs.mkdir(directoryPath, { recursive: true })

    await fs.writeFile(UploadRoute, Buffer.from(buffer))

    return UploadRoute
  } catch (error) {
    console.error(`Error saving the file "${file.name}":`, error)
    throw error
  }
}
