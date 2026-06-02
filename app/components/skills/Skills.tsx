const Skills = () => {
  return (
    <section className="skills-section">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">My Skills</h2>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          I have experience in the following areas of digital marketing:
        </p>
        <ul className="list-disc list-inside mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          <li>SEO (Search Engine Optimization)</li>
          <li>Content Creation</li>
          <li>Social Media Management</li>
          <li>Email Marketing</li>
          <li>PPC (Pay-Per-Click) Advertising</li>
        </ul>
      </div>
    </section>
  );
};

export default Skills;