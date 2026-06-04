const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </p>
    </div>
  );
};

export default NotFound;