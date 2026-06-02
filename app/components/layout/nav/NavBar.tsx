const NavBar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">    
        <div className="container mx-auto flex items-center justify-between">
            <div className="text-2xl font-bold">My Portfolio</div>
            <div className="space-x-4">
                <a href="/" className="hover:text-gray-400">Home</a>    
                <a href="/about" className="hover:text-gray-400">About</a>
                <a href="/contact" className="hover:text-gray-400">Contact</a>
            </div>
        </div>
    </nav>
  );
}
export default NavBar;
   
