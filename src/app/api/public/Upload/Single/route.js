import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'
import UploadRouteHandler from '../../../../../serverHelpers/Funcs/Uploads/UploadRouteHandler'

export async function POST (req) {
  try {
    const formData = await req.formData()
    const file = formData.get('Files')

    const url = await saveFile(file)

    return NextResponse.json(url)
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
    console.error('Error saving the file:', error)
    throw error
  }
}
