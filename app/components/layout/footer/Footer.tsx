const Footer = () => {
  return (
    <footer className="bg-zinc-100 dark:bg-zinc-800 py-8">
      <div className="container mx-auto px-4">
        <p className="text-center text-zinc-600 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} My Digital Marketing Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;