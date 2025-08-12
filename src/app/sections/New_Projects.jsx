import {
  Animator,
  ScrollContainer,
  ScrollPage,
  batch,
  FadeIn,
  MoveIn,
  Sticky,StickyIn,ZoomIn
} from "react-scroll-motion";

export default function ProjectsMotion() {
  const fadeInMoveIn = batch(FadeIn(), MoveIn(0, 200), Sticky());
  const ZoomInScrollOut = batch(StickyIn(), FadeIn(), ZoomIn());

  const projects = [
    { id: 1, name: "Project 1", color: "bg-blue-500" },
    { id: 2, name: "Project 2", color: "bg-green-500" },
    { id: 3, name: "Project 3", color: "bg-red-500" },
    { id: 4, name: "Project 4", color: "bg-yellow-500" },
  ];

  return (
    <ScrollContainer className="flex">
      {projects.map((project) => (
        <ScrollPage key={project.id} page={project.id}>
          <Animator animation={ZoomInScrollOut}>
            <div
              className={`min-w-screen h-screen flex items-center justify-center text-white text-4xl font-bold ${project.color}`}
            >
              {project.name}
            </div>
          </Animator>
        </ScrollPage>
      ))}
    </ScrollContainer>
  );
}
