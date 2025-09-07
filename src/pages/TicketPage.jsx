import logoFull from '../assets/images/logo-full.svg'
import iconGithub from '../assets/images/icon-github.svg'

export const TicketPage = ({ userInfo }) => {

    const {fullName, email, username, avatar} = userInfo

    return(
        <div className="ticket-page">
            <h1>Crongrats, <span className="full-name">{fullName}</span>! Your ticket is ready </h1>
            <p>We've emailed your ticket to <span className="email">{email}</span> and will send updates in the run up to the event.</p>~
            <div className="ticket">
                <img 
                    className='logo' 
                    src={logoFull} 
                    alt="Logo" 
                />
                <span className='event-info'>Jan 31, 2025 / Austin, TX</span>


                <div className="user-section">
                    <img 
                        className='avatar' 
                        src={URL.createObjectURL(avatar)} 
                        alt="Avatar" 
                    />

                    <div className="user-info">

                        <span className='full-name'>{fullName}</span>
                        <div className="github-info">
                            <img 
                                src={iconGithub} 
                                alt="Ícone do github" 
                            />
                            <span>@{username}</span>
                        </div>
                    </div>
                </div>

                <span className="ticket-id">#01069</span>
            </div>
        </div>
    )
}