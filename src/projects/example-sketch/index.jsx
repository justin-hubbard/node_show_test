import ProjectLayout from "../../components/ProjectLayout";
import P5Wrapper from "../../components/P5Wrapper";
import { getProject } from "../../data/portfolio";

const project = getProject("example-sketch");

export default function ExampleSketchPage() {
  return (
    <ProjectLayout
      project={project}
      description={
        <>
          <p>
            This is where you describe the project in more depth. What was the process?
            What are the interesting technical or artistic decisions?
          </p>
          <p>
            The sketch above is loaded from <code>public/sketches/example-sketch.js</code>.
            Replace it with your own file and update the path in <code>portfolio.js</code>.
          </p>
        </>
      }
    >
      <P5Wrapper sketchFile={project.sketchFile} height="500px" />
    </ProjectLayout>
  );
}
