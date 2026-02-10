function AppFooter()
{
    let year = new Date().getFullYear();
    return(
        <footer>
            <p>&copy; <span>{year}</span> Notes-Keeper. All Rights Reserved.</p>
        </footer>
    )
}

export default AppFooter;