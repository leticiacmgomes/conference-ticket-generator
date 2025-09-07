import { useState } from "react"

import iconUpload from '../../assets/images/icon-upload.svg'
import iconInfo from '../../assets/images/icon-info.svg'

export const FileInput = ({ setUserInfo, id, error, avatar }) => {
    const handleAvatarChange = (e) => {
        const file = e.target.files[0]

        if (file) {
            setUserInfo(prev => ({
                ...prev, 
                avatar: file
            }))
        }
    }

    const removeAvatar = () => {
        setUserInfo(prev => ({
            ...prev,
            avatar: ''
        }))
    }

    return(
        <div className="file-input">
            <label htmlFor={id}>Upload Avatar</label>

            <input
                required
                name="avatar"
                type="file" 
                id={id} 
                accept="image/*"
                onChange={(e) => handleAvatarChange(e)}
            />

            <label htmlFor={`${avatar == '' ? id : ''}`} className="file-input-box">
                {avatar ?
                    <div className="file-input-box-complete">
                        <img className="preview" src={URL.createObjectURL(avatar)} alt="Preview do avatar" />
                        <button className="remove-button" onClick={removeAvatar}>
                            Remove image
                        </button>

                        <label className="change-button" htmlFor={id}>
                            Change image
                        </label>
                    </div>
                    :
                    <div className="file-input-box-incomplete">
                        <img className="icon-upload" src={iconUpload} alt="Ícone de upload" />
                        <span className="file-input-placeholder">
                            Drag and drop or click to upload
                        </span>
                    </div>

                }
            </label>

            <span className={`info ${error ? 'invalid' : ''}`}>
                <img 
                    src={iconInfo} 
                    alt="Ícone de informação" 
                />
                {error || "Upload your photo (JPG or PNG, max-size: 500KB)."}
            </span>
        </div>
    )
}