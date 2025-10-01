'use client'
import React, { useEffect, useRef, useState } from 'react'
import './EnterBusinessInfo.css'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import RegisterWrapper from '../RegisterWrapper/RegisterWrapper'
import ErrorDataRequired from '../ErrorDataRequired/ErrorDataRequired'
import { useDispatch } from 'react-redux'
import { UserSingleUploadAction } from '../../../redux/User/UserAction'

const EnterBusinessInfo = ({
    selectedImage,
    setSelectedImage,
    nameBarberShop,
    setNameBarberShop,
    guildNumber,
    setGuildNumber,
    setRegisterStep,
    imagePreview,
    setImagePreview,
}) => {
    const lng = FrontLang('login-register')
    const [error, setError] = useState(false)

    const submitHandler = () => {
        if (selectedImage && nameBarberShop && guildNumber && imagePreview)
            setRegisterStep(8)
        else setError(true)
    }

    const fileInputRef = useRef()
    const handleFileChange = () => {
        const selectedFile = fileInputRef.current.files[0]
        setSelectedImage(selectedFile)

        const fileUrl = URL.createObjectURL(selectedFile)
        setImagePreview(fileUrl)
    }

    useEffect(() => {
        // console.log(selectedImage)
        if (selectedImage) handleImageUpload()
    }, [selectedImage])

    const dispatch = useDispatch()

    const handleImageUpload = () => {
        const formData = new FormData()
        formData.append('Files', selectedImage)

        dispatch(UserSingleUploadAction({ body: formData }))
    }

    return (
        <RegisterWrapper>
            {error ? (
                <ErrorDataRequired>
                    {lng('enterBusinessInfo')}
                </ErrorDataRequired>
            ) : null}
            <div className="flex flex-col justify-between pb-6 h-[90vh] md:h-[600px] pt-[60px]">
                <h3 className="text-tertiary text-center text-2xl md:text-4xl leading-9 font-bold">
                    {lng('enterBusinessInfo')}
                </h3>
                <form
                    onSubmit={submitHandler}
                    className="flex flex-col justify-center my-5"
                >
                    <div className="SalonImgWrapper flex mb-5 justify-center relative">
                        <div className=" mx-auto border-2 border-[#9DA0A4] rounded-[100px] w-[88px] h-[88px] cursor-pointer">
                            <img
                                src={
                                    imagePreview
                                        ? imagePreview
                                        : '/icon/page/uploadImage.png'
                                }
                                alt="uploadImage"
                                className="object-cover rounded-full w-[88px]  h-[88px] mx-auto"
                                onClick={(e) => fileInputRef.current?.click()}
                            />

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                id="upload_file"
                                className="hidden"
                            />
                        </div>
                        <p
                            className="lableUpload text-[#9DA0A4]"
                            onClick={(e) => fileInputRef.current?.click()}
                        >
                            {lng('addImage')}
                        </p>
                    </div>
                    <input
                        value={nameBarberShop}
                        type="text"
                        onChange={(e) => setNameBarberShop(e.target.value)}
                        className="mx-auto w-[278px] md:w-[330px] mt-10 h-[40px]  s:p-4 sm:p-4  p-5 rounded-md bg-transparent border-2 border-midGray placeholder:text-sm"
                        placeholder={lng('businessNameInfo')}
                    />
                    <input
                        value={guildNumber}
                        type="text"
                        onChange={(e) => setGuildNumber(e.target.value)}
                        className="mx-auto w-[278px] md:w-[330px] mt-10 h-[40px]  s:p-4 sm:p-4  p-5 rounded-md bg-transparent border-2 border-midGray placeholder:text-sm"
                        placeholder={lng('idInfo')}
                    />

                </form>
                <div className="flex justify-center">
                    <button
                        onClick={submitHandler}
                        className={`${!nameBarberShop || !guildNumber ? "bg-midSlate" : "bg-primary "} text-mainWhite w-[242px] h-[63px] rounded-lg text-2xl`}
                    >
                        {lng('continue')}
                    </button>
                </div>
            </div>
        </RegisterWrapper>
    )
}

export default EnterBusinessInfo
