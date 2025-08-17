import { task_img } from "../../assets/images/Images";
import Button from "../components/Button";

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
      <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-10">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 bg-gr ay-100 grid gap-4 backdrop-blur-xs border-1 relative z-[999]   rounded-lg shadow-md hover:shadow-xl transition duration-300"
            data-scroll
            data-scroll-speed={(i % 2 === 0) ? "1" : "-1"}
          >
            <img src={task_img} alt="project img" className="h-[200px] object-cover rounded-md" 
            loading="lazy"
            />
            <h3 className="text-xl font-bold mb-2">Project {i}</h3>
            <p>Some quick description about the project and its features.</p>
            {/* tags */}
            <div className="flex flex-wrap gap-1 ">
                {[1, 2, 3].map((i) => (
                  <Button className=" opacity-75 " size="xs" variant="outline" text={"Reactjs"} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

