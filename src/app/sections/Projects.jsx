export default function Projects() {
  return (
    <section className="min-h-screen p-10" data-scroll-section>
      <h2
        className="text-3xl font-semibold mb-6"
        data-scroll
        data-scroll-class="in-view"
      >
        My Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 bg-gr ay-100 backdrop-blur-sm border-1   rounded-lg shadow-md hover:shadow-xl transition duration-300"
            data-scroll
            data-scroll-speed={(i % 2 === 0) ? "1" : "-1"}
          >
            <h3 className="text-xl font-bold mb-2">Project {i}</h3>
            <p>Some quick description about the project and its features.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

