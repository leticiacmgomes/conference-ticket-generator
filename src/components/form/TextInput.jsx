import iconInfo from '../../assets/images/icon-info.svg'

export const TextInput = ({ id, labelText, placeholder, value, handleChange, error }) => {
    return(
        <div className="text-input">
            <label htmlFor={id}>{labelText}</label>
            <input
                className={`${error ? 'invalid' : ''}`}
                required
                type="text"
                id={id}
                placeholder={placeholder}
                value={value}
                onChange={(e) => {handleChange(id, e.target.value)}}
            />
            {error && 
                <span className="error-text">
                    <img src={iconInfo} alt="Ícone de info" />
                    {error}
                </span>
            }
        </div>
    )
}