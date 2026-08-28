function Footer() {
    const date = new Date();
    return (
        <footer className="bg-gradient-to-r from-gray-700 to-gray-900 py-5">
            <div className="flex place-content-center text-gray-200 text-[20px] font-bold">
            &copy; {date.getFullYear()}, Cryptofy
            </div>
        </footer>
    )
}
export default Footer;