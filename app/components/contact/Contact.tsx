const Contact = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
          Feel free to reach out to me for any inquiries or collaborations.
        </p>
        <a
          href="mailto:your.email@example.com"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Send an Email
        </a>
      </div>
  );
};

export default Contact;