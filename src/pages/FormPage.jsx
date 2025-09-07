

import { useState } from "react"

import { TextInput } from "../components/form/TextInput"
import { FileInput } from "../components/form/FileInput"

import { validateForm } from "../utils/validateForm"

export const FormPage = ({ userInfo, setUserInfo, setIsFormValid }) => {

    const [errors, setErrors] = useState({})

    const handleChange = (field, value) => {
        setUserInfo({
            ...userInfo,
            [field]: value
        })
    }

    return (
        <form className="form-page" onSubmit={(e) => {
            e.preventDefault()
            const newErrors = validateForm(userInfo)
            setErrors(newErrors)

            if (Object.keys(newErrors).length > 0) {
                return
            }

            setIsFormValid(true)
            
        }}>
            <h2>Your Journey to Coding Conf 2025 Starts Here!</h2>
            <p>Secure your spot at next year's biggest coding conference.</p>

            <FileInput
                avatar={userInfo.avatar}
                error={errors.avatar}
                id="file"
                setUserInfo={setUserInfo}
            />

            <TextInput
                error={errors.fullName}
                id='fullName'
                labelText='Full Name'
                placeholder={null}
                value={userInfo.fullName}
                handleChange={handleChange}
            />

            <TextInput
                error={errors.email}
                id='email'
                labelText='Email Address'
                placeholder='example@email.com'
                value={userInfo.email}
                handleChange={handleChange}
            />

            <TextInput
                error={errors.username}
                id='username'
                labelText='GitHub Username'
                placeholder='@yourusername'
                value={userInfo.username}
                handleChange={handleChange}
            />

            <button className="generate-ticket-button">
                Generate My Ticket
            </button>
        </form>
    )
}