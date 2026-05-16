const Footer = () => {
    const handleClick = () => {
        const email = prompt('Enter your email');
        alert(`Fake sending email to : ${email}`);
    }
    return (
        <footer className="rounded-bottom-5 row align-items-center mx-0">
            <div onClick={handleClick}
                 className="btn btn-danger col-sm-2 offset-sm-3 px-0">
                Send me email
            </div>
        </footer>
    )
}

export default Footer;