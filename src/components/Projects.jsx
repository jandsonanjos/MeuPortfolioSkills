/** export default function Projects() {

  const projects = [
    {
      title: "MinuCrudFullStack",
      description: "Task manager built with Node.js, MySQL and Docker"
    },
    {
      title: "DevOps Pipeline",
      description: "CI/CD pipeline using GitHub Actions"
    },
    {
      title: "Terraform AWS Infrastructure",
      description: "Infrastructure as Code with Terraform"
    },
    
    {
      title: "Kubernetes Cluster",
      description: "Managed Kubernetes cluster on AWS EKS",
    },
    {
    title: "Dockerized Web App",
    description: "Web application containerized with Docker" 
    },
    {
      title: "Monitoring with Prometheus",
      description: "Application monitoring using Prometheus and Grafana"
    },
    
    
  ]

  return (
    <section className="p-10">

      <h2 className="text-3xl font-bold text-center mb-8">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {projects.map((project,index)=>(
          <div key={index} className="shadow-lg p-6 rounded-xl">

            <h3 className="text-xl font-bold">
              {project.title}
            </h3>

            <p className="mt-2">
              {project.description}
            </p>

          </div>
        ))}

      </div>

    </section>

    
  )
/* } */


import { useState } from "react";
import Card from "./Card";

export default function Projects() {
  const [projects, setProjects] = useState([
    { title: "MinuCrudFullStack", description: "Task manager built with Node.js, MySQL and Docker" },
    { title: "DevOps Pipeline", description: "CI/CD pipeline using GitHub Actions" },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addProject = () => {
    if (title.trim() && description.trim()) {
      setProjects([...projects, { title, description }]);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>

      {/* Formulário */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Título do projeto"
          className="p-3 border border-gray-300 rounded-md flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descrição do projeto"
          className="p-3 border border-gray-300 rounded-md flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={addProject}
          style={{ backgroundColor: "#00A1FF", hover: { backgroundColor: "#007ACC" } }}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-900 transition-colors font-bold hover:shadow-lg"
        >
          Adicionar
        </button>
      </div>

      {/* Grid de Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card key={index} title={project.title} description={project.description} />
        ))}
      </div>
    </section>
  );
}