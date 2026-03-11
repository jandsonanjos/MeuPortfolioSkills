export default function Navbar() {
  return (

    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px",
      background: "#111",
      color: "white"
    }}>

      <h2>Jandson DevOps</h2>

      <div>
        <a href="skills">Skills </a>
        <a href="projects">Projects </a>
        <a href="contact">Contact</a>
      </div>

    </nav>
  )
}