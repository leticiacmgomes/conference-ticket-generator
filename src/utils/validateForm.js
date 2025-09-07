export const validateForm = (userInfo) => {
    const errors = {}

    const regex = /\S+@\S+\.\S+/

    if (!regex.test(userInfo.email)) {
        errors.email = "Please enter a valid email address"
    }

    if (!userInfo.fullName.trim()) {
        errors.fullName = "Can't be blank!!"
    }

    if (!userInfo.username.trim()) {
        errors.username = "Can't be blank!"
    }

    if (userInfo.avatar.size > 500 * 1024) {
        errors.avatar = "File too large. Please upload a photo under 500KB"
    }

    return errors
}